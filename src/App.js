import logo from './koinx-logo.svg';
import './App.css';
import { FiAlertCircle, FiChevronDown } from "react-icons/fi";
import Card from '@mui/material/Card';
import Checkbox from '@mui/material/Checkbox';
import './api/CapitalGainsAPI'
import { getCapitalGains } from './api/CapitalGainsAPI';
import { getHoldingsData } from './api/HoldingsAPI';
import { use, useEffect, useState } from 'react';
import Tooltip from '@mui/material/Tooltip';
import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';
import Stack from '@mui/material/Stack';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CircularProgress from '@mui/material/CircularProgress';
import Confetti from 'react-confetti';
//import CardContent from '@mui/material/CardContent';

function App() {
  const [capitalGainsData, setCapitalGainsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checkedAssets, setCheckedAssets] = useState([]);
  const [holdingsData, setHoldingsData] = useState({ HoldingsMockData: [] });
  const [effectiveCapitalGains, setEffectiveCapitalGains] = useState(0);
  const [af_stcg_profits, setAf_stcg_profits] = useState(0);
  const [af_stcg_losses, setAf_stcg_losses] = useState(0);
  const [af_ltcg_profits, setAf_ltcg_profits] = useState(0);
  const [af_ltcg_losses, setAf_ltcg_losses] = useState(0);
  const [page, setPage] = useState(1);

  // Pagination logic
  const itemsPerPage = 5;
  const totalPages = Math.ceil(holdingsData.HoldingsMockData.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedHoldings = holdingsData?.HoldingsMockData.slice(startIndex, endIndex);

  useEffect(() => {
    // Fetch capital gains data from the API
    getCapitalGains()
      .then((data) => {
        console.log('Capital Gains Data:', data);
        setCapitalGainsData(data);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    // Fetch holdings data from the API
    getHoldingsData()
      .then((data) => {
        console.log('Holdings Data:', data);
        setHoldingsData(data);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    //calculating effective capital gains based on checked assets and updating the after harvesting values accordingly
    function calculateEffectiveCapitalGains() {
      console.log('Calculating effective capital gains for checked assets:', checkedAssets);
      if (checkedAssets.length === 0) {
        effectiveCapitalGains_af = realisedCapitalGains;
        setAf_stcg_profits(capitalGainsData?.capitalGains.stcg.profits || 0);
        setAf_stcg_losses(capitalGainsData?.capitalGains.stcg.losses || 0);
        setAf_ltcg_profits(capitalGainsData?.capitalGains.ltcg.profits || 0);
        setAf_ltcg_losses(capitalGainsData?.capitalGains.ltcg.losses || 0);
        setEffectiveCapitalGains(effectiveCapitalGains_af);

      }
      else {
        for (let asset of checkedAssets) {
          const holding = holdingsData.HoldingsMockData.find(h => h.coinName === asset);
          if (holding) {
            let stcg = holding.stcg.gain + holding.stcg.balance;
            let ltcg = holding.ltcg.gain + holding.ltcg.balance;
            if (stcg > 0) {
              stcg_profits_af += stcg;
            }
            else {
              stcg_losses_af += Math.abs(stcg);
            }
            if (ltcg > 0) {
              ltcg_profits_af = ltcg;
            }
            else {
              ltcg_losses_af += Math.abs(ltcg);
            }
          } //if holding exists
        } //for loop
        effectiveCapitalGains_af = (stcg_profits_af - stcg_losses_af) + (ltcg_profits_af - ltcg_losses_af);
      } //else

      setAf_stcg_profits(stcg_profits_af);
      setAf_stcg_losses(stcg_losses_af);
      setAf_ltcg_profits(ltcg_profits_af);
      setAf_ltcg_losses(ltcg_losses_af);
      setEffectiveCapitalGains(effectiveCapitalGains_af);
    }
    calculateEffectiveCapitalGains();
  }, [checkedAssets, capitalGainsData, holdingsData]);




//Calculating realised capital gains based on the API data

  let realisedCapitalGains = (capitalGainsData?.capitalGains.stcg.profits - capitalGainsData?.capitalGains.stcg.losses) + (capitalGainsData?.capitalGains.ltcg.profits - capitalGainsData?.capitalGains.ltcg.losses);
  let stcg_profits_af = capitalGainsData?.capitalGains.stcg.profits || 0;
  let stcg_losses_af = capitalGainsData?.capitalGains.stcg.losses || 0;
  let ltcg_profits_af = capitalGainsData?.capitalGains.ltcg.profits || 0;
  let ltcg_losses_af = capitalGainsData?.capitalGains.ltcg.losses || 0;
  let effectiveCapitalGains_af = realisedCapitalGains;





  return (
    <div className="App">
      <div className="header">
        <img src={logo} className="App-logo" alt="logo" />
      </div>
      <div className="content">
        <h1>Tax Harvesting <tooltip title="Its only for educational purpose"> <a className='App-link' href="#how-it-works">How it works?</a></tooltip>
        </h1>
      </div>
      <details className="disclaimer">
        <summary>
          <FiAlertCircle size='30px' color='blue' />
          <span>Important Notes & Disclaimers</span>
          <FiChevronDown size='18px' style={{ marginLeft: 'auto' }} />
        </summary>
        <div className="disclaimer-body">
          <p>1. This is a demo application built for educational purposes and should not be used for actual tax harvesting without consulting a financial advisor.</p>
          <p>2. The tax harvesting strategies implemented in this application are based on general principles and may not be suitable for all investors or tax situations.</p>
          <p>3. Users should be aware of the risks associated with tax harvesting, including potential market volatility and the possibility of triggering wash sale rules.</p>
          <p>4. The application does not provide personalized financial advice, and users should seek professional guidance before making any investment decisions.</p>
        </div>
      </details>

      <div className="cards">
        {loading ? (<div className="loading">
          <CircularProgress />
        </div>) : (
          <>
            <Card className="pre-harvest">
              <div style={{ padding: '15px' }}>
                <table>
                  <thead><tr colspan="3">Pre Harvesting</tr>
                    <tr>
                      <th></th>
                      <th>Short-term</th>
                      <th>Long-term</th>
                    </tr>
                  </thead>
                  <tr>
                    <td className='capt-data'>Profits</td>
                    <td>${capitalGainsData?.capitalGains.stcg.profits.toLocaleString('en-IN')}</td>
                    <td>${capitalGainsData?.capitalGains.ltcg.profits.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr>
                    <td className='capt-data'>Losses</td>
                    <td>${capitalGainsData?.capitalGains.stcg.losses.toLocaleString('en-IN')}</td>
                    <td>${capitalGainsData?.capitalGains.ltcg.losses.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr>
                    <td className='capt-data'>Net Capital Gains</td>
                    <td>${(capitalGainsData?.capitalGains.stcg.profits - capitalGainsData?.capitalGains.stcg.losses).toLocaleString('en-IN')}</td>
                    <td>${(capitalGainsData?.capitalGains.ltcg.profits - capitalGainsData?.capitalGains.ltcg.losses).toLocaleString('en-IN')}</td>
                  </tr>
                </table>
                <h4>Realised Capital Gains : ${realisedCapitalGains.toLocaleString('en-IN', { minimumFractionDigits: 3, maximumFractionDigits: 3 })}</h4>
              </div>
            </Card>
            <Card className="after-harvest">
              <div style={{ padding: '15px' }}>
                <table>
                  <thead><tr colspan="3">After Harvesting</tr>
                    <tr>
                      <th></th>
                      <th>Short-term</th>
                      <th>Long-term</th>
                    </tr>
                  </thead>
                  <tbody>

                    <tr>
                      <td className='capt-data'>Profits</td>
                      <td>${af_stcg_profits.toLocaleString('en-IN')}</td>
                      <td>${af_ltcg_profits.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr>
                      <td className='capt-data'>Losses</td>
                      <td>${af_stcg_losses.toLocaleString('en-IN')}</td>
                      <td>${af_ltcg_losses.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr>
                      <td className='capt-data'>Net Capital Gains</td>
                      <td>${(af_stcg_profits - af_stcg_losses).toLocaleString('en-IN')}</td>
                      <td>${(af_ltcg_profits - af_ltcg_losses).toLocaleString('en-IN')}</td>
                    </tr>

                  </tbody>

                </table>
                <h4>Effective Capital Gains : ${effectiveCapitalGains.toLocaleString('en-IN', { minimumFractionDigits: 3, maximumFractionDigits: 3 })}</h4>
                <p className="Save-msg">
                  {(effectiveCapitalGains < realisedCapitalGains) && (
                    <>

                      <p className="success-msg">
                        🎉 Congratulations! You're going to save  ${(realisedCapitalGains - effectiveCapitalGains).toLocaleString('en-IN', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} through tax harvesting.
                      </p>
                    </>
                  )}
                </p>
              </div>
            </Card>
          </>
        )}
      </div>

      {/* Holdings table */}
      <div className='holdings'>
        <Card className="holdings-card">
          <div style={{ padding: '15px' }}>
            <div style={{ fontWeight: 'bold', fontSize: '25px', margin: '20px' }}>Holdings</div>
            <table>
              <thead>
                <tr className='holdings-header'>
                  <th><Checkbox /></th>
                  <th className='capt-data'>Asset</th>
                  <th>Holdings
                    <div className='sub-text' >
                      Current Market Rate
                    </div>
                  </th>
                  <th>Total Currrent Value</th>
                  <th>Short-term</th>
                  <th>Long-term</th>
                  <th>Amount to sell </th>
                </tr>
              </thead>

              <tbody className="holdings-body-data">

                {paginatedHoldings?.map((holding, index) => (
                  <tr key={index} className="holdings-body">
                    <td data-label="Select"><Checkbox checked={checkedAssets.includes(holding.coinName)} onChange={() => {
                      if (checkedAssets.includes(holding.coinName)) {
                        setCheckedAssets(checkedAssets.filter(coinName => coinName !== holding.coinName));
                      } else {
                        setCheckedAssets([...checkedAssets, holding.coinName]);
                      }

                    }} /></td>
                    <td data-label="Asset">
                      <div className="asset">
                        <img src={holding.logo} alt={holding.coin} />

                        <span className="coin-name">{holding.coinName}</span>
                        <div className="ticker sub-text">{holding.coin}</div>

                      </div>
                    </td>
                    <td data-label="Holdings">
                      <span className="total-holding">{holding.totalHolding.toLocaleString('en-IN', {
                        minimumFractionDigits: 3,
                        maximumFractionDigits: 3
                      })} {holding.coin}</span>
                      <div className="rate sub-text" >${holding.currentPrice.toFixed(3)}/{holding.coin}</div>
                    </td>
                    <td data-label="Total Value">${(holding.currentPrice * holding.totalHolding).toLocaleString('en-IN', {
                      minimumFractionDigits: 3,
                      maximumFractionDigits: 3
                    })}</td>
                    <td data-label="Short-term">
                      <span className={holding.stcg.gain >= 0 ? 'amount' : 'negative'}>${(holding.stcg.gain + holding.stcg.balance).toLocaleString('en-IN', {
                        minimumFractionDigits: 3,
                        maximumFractionDigits: 3
                      })}</span>
                      <div className="sub-unit sub-text">{holding.stcg.balance.toFixed(3)} {holding.coin}</div>
                    </td>
                    <td data-label="Long-term">
                      <span className={holding.ltcg.gain >= 0 ? 'amount' : 'negative'}>${(holding.ltcg.gain + holding.ltcg.balance).toLocaleString('en-IN', {
                        minimumFractionDigits: 3,
                        maximumFractionDigits: 3
                      })}</span>
                      <div className="sub-unit sub-text">{holding.ltcg.balance.toFixed(3)} {holding.coin}</div>
                    </td>
                    <td data-label="Amount to Sell">{checkedAssets.includes(holding.coinName) ? `${holding.totalHolding.toLocaleString('en-IN', {
                      minimumFractionDigits: 3,
                      maximumFractionDigits: 3
                    })}${holding.coin}` : '-'}</td>


                  </tr>
                ))}

              </tbody>

              {/* //If loading is true, show CircularProgress, else show the holdings data in the table */}
            </table>
            <div className="pagination">
              <Stack spacing={2}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(event, value) => setPage(value)}
                  renderItem={(item) => (
                    <PaginationItem
                      components={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
                      {...item}
                    />
                  )}
                />
              </Stack></div>
          </div>
        </Card>
      </div>

    </div>
  );
}

export default App;
