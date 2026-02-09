// import React, { useEffect, useState } from 'react';
// import Layout from '../components/Layout';
// import './ReportPage.css';
// import { Link } from 'react-router-dom';
// import axios from 'axios';
// import { useContext } from "react";
// import { SummaryStatsContext } from "../context/SummaryStatsContext";
// const ReportPage = () => {
   
//     const { summaryStats } = useContext(SummaryStatsContext);
//     if (!summaryStats) {
//         return (
//             <Layout>
//                 <p style={{ textAlign: "center", marginTop: "50px" }}>
//                     Loading report data...
//                 </p>
//             </Layout>
//         );
//     }
//     // Create bins for particle size
// const sizeBins = {
//     "<300": 0,
//     "300-500": 0,
//     "500-1000": 0,
//     ">1000": 0
// };

// summaryStats?.averageAreas && Object.entries(summaryStats.averageAreas).forEach(([type, area]) => {
//     // you could also calculate from actual data if available
//     if (area < 300) sizeBins["<300"]++;
//     else if (area <= 500) sizeBins["300-500"]++;
//     else if (area <= 1000) sizeBins["500-1000"]++;
//     else sizeBins[">1000"]++;
// });

// // Convert counts to percentages for bar heights
// const totalSizes = Object.values(sizeBins).reduce((a, b) => a + b, 0);
// const sizePercentages = {};
// Object.keys(sizeBins).forEach(key => {
//     sizePercentages[key] = totalSizes > 0 ? (sizeBins[key] / totalSizes) * 100 : 0;
// });

// // Morphological percentages
// const typePercentages = {};
// Object.entries(summaryStats.typeCounts || {}).forEach(([type, count]) => {
//     typePercentages[type] = summaryStats.totalParticles > 0 ? (count / summaryStats.totalParticles) * 100 : 0;
// });


//     return (
//         <Layout>
//             {/* ---------- Header ---------- */}
//             <div className="report-header">
//                 <h1>Microplastic Analysis Report</h1>
//             </div>

//             {/* ---------- Actions ---------- */}
//             <div className="report-actions">
//                 <button className="btn">Export Report</button>
//                 <button className="btn">Share Report</button>
//             </div>

//             {/* ---------- Overview ---------- */}
//             <section className="section-card">
//                 <h2 className="section-title">Analysis Overview</h2>
//                 <div className="stats-overview">
//                     <div className="stat-item">
//                         {/* <div className="value">18</div> */}<div className="value">{summaryStats.totalParticles}</div>
//                         <div className="label">Total Particles Detected</div>
//                     </div>
//                     <div className="stat-item">
//                         <div className="value">~656 px²</div>
//                         <div className="label">Average Particle Area</div>
//                     </div>
//                     <div className="stat-item">
//                         {/* <div className="value">Fragment</div> */}<div className="value">
//                             {/* {summaryStats.mostCommon.toUpperCase()} */}
//                             {summaryStats.mostCommon?.toUpperCase() || "N/A"}

//                         </div>
//                         <div className="label">Dominant Morphology</div>
//                     </div>
//                 </div>
//             </section>

//             {/* ---------- Morphological Summary ---------- */}
//             <section className="section-card">
//                 <h2 className="section-title">Particle Morphological Summary</h2>
//                 <table className="data-table">
//                     <thead>
//                         <tr>
//                             <th>Class</th>
//                             <th>Average Area (px²)</th>
//                             <th>Remarks</th>
//                         </tr>
//                     </thead>
//                     {/* <tbody>
//                         <tr>
//                             <td>Fiber</td>
//                             <td>~490</td>
//                             <td>Long, thin elongated shapes</td>
//                         </tr>
//                         <tr>
//                             <td>Fragment</td>
//                             <td>~1250</td>
//                             <td>Irregular, moderately circular</td>
//                         </tr>
//                         <tr>
//                             <td>Film</td>
//                             <td>~820</td>
//                             <td>Sheet-like structure</td>
//                         </tr>
//                         <tr>
//                             <td>Pellet</td>
//                             <td>~62</td>
//                             <td>Spherical microbeads</td>
//                         </tr>
//                     </tbody> */}
//                     {/* <tbody>
//                         {Object.entries(summaryStats.averageAreas).map(([type, area]) => (
//                             <tr key={type}>
//                                 <td>{type.toUpperCase()}</td>
//                                 <td>~{area.toFixed(0)}</td>
//                                 <td>Derived from batch analysis</td>
//                             </tr>
//                         ))}
//                     </tbody> */}
//                     <tbody>
//                         {Object.entries(summaryStats.averageAreas || {}).map(([type, area]) => (
//                             <tr key={type}>
//                                 <td>{type.toUpperCase()}</td>
//                                 <td>~{area.toFixed(0)}</td>
//                                 <td>Derived from batch analysis</td>
//                             </tr>
//                         ))}
//                     </tbody>

//                 </table>
//             </section>

//             {/* ---------- Charts ---------- */}
//             <section className="section-card">
//                 <div className="charts-container">
//                     <div className="chart">
//                         <h3 className="chart-title">Size Distribution</h3>

//                         {/* <div className="bar-chart">
//                             <div className="bar" style={{ height: '15%' }}>
//                                 <div className="bar-label">&lt;300 px²</div>
//                             </div>
//                             <div className="bar" style={{ height: '35%' }}>
//                                 <div className="bar-label">300–500 px²</div>
//                             </div>
//                             <div className="bar" style={{ height: '70%' }}>
//                                 <div className="bar-label">500–1000 px²</div>
//                             </div>
//                             <div className="bar" style={{ height: '95%' }}>
//                                 <div className="bar-label">&gt;1000 px²</div>
//                             </div>
//                         </div> */}
//                         <div className="bar-chart">
//     {Object.entries(sizePercentages).map(([label, percent]) => (
//         <div key={label} className="bar" style={{ height: `${percent}%` }}>
//             <div className="bar-label">{label} px²</div>
//         </div>
//     ))}
// </div>


//                     </div>


//                     {/* <div className="chart">
//                         <h3 className="chart-title">Morphological Distribution</h3>
//                         <div className="bar-chart">
//                             <div className="bar bar-green" style={{ height: '90%' }}>
//                                 <div className="bar-label">Fiber</div>
//                             </div>
//                             <div className="bar bar-green" style={{ height: '65%' }}>
//                                 <div className="bar-label">Fragment</div>
//                             </div>
//                             <div className="bar bar-green" style={{ height: '45%' }}>
//                                 <div className="bar-label">Film</div>
//                             </div>
//                             <div className="bar bar-green" style={{ height: '25%' }}>
//                                 <div className="bar-label">Pellet</div>
//                             </div>
//                         </div>
                       

//                     </div> */}
//                     <div className="chart">
//     <h3 className="chart-title">Morphological Distribution</h3>
//     <div className="bar-chart">
//         {Object.entries(typePercentages).map(([type, percent]) => (
//             <div key={type} className="bar bar-green" style={{ height: `${percent}%` }}>
//                 <div className="bar-label">{type.charAt(0).toUpperCase() + type.slice(1)}</div>
//             </div>
//         ))}
//     </div>
// </div>

//                 </div>
//             </section>

//             {/* ---------- Insights ---------- */}
//             <section className="section-card">
//                 <h2 className="section-title">AI Insights & Interpretation</h2>
//                 <ul className="insights-list">
//                     <li>
//                         The analysis confirms that <strong>fragments dominate</strong> the dataset with large areas (~1250 px²),
//                         exhibiting near-circular shapes and moderate size. matching their elongated textile morphology.
//                     </li>
//                     <li>
//                         <strong>Fibers</strong> matching their elongated textile morphology (~490 px²).
//                     </li>
//                     <li>
//                         <strong>Films</strong> show flexible, variable forms, indicating thin sheet-like particles (~820 px²).
//                     </li>
//                     <li>
//                         <strong>Pellets</strong> have small areas (~62 px²), suggesting spherical industrial microbeads.
//                     </li>
//                     <li>
//                         Overall, these quantitative shape metrics validate the model’s
//                         ability to distinguish between microplastic morphologies with measurable precision.
//                     </li>
//                 </ul>

//             </section>

//             {/* ---------- CTA ---------- */}
//             <div style={{ textAlign: 'center', marginTop: '20px' }}>
//                 <Link
//                     to="/upload"
//                     className="btn btn-primary"
//                     style={{ padding: '15px 40px', fontSize: '1.1em' }}
//                 >
//                     Start New Analysis
//                 </Link>
//             </div>
//         </Layout>
//     );
// };

// export default ReportPage;
import React, { useContext } from "react";
import Layout from "../components/Layout";
import "./ReportPage.css";
import { Link } from "react-router-dom";
import { SummaryStatsContext } from "../context/SummaryStatsContext";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const ReportPage = () => {
  const { summaryStats } = useContext(SummaryStatsContext);

  if (!summaryStats) {
    return (
      <Layout>
        <p style={{ textAlign: "center", marginTop: "50px" }}>
          Loading report data...
        </p>
      </Layout>
    );
  }

  // ---------- Particle Size Bins ----------
  const sizeBins = {
    "<300": 0,
    "300-500": 0,
    "500-1000": 0,
    ">1000": 0,
  };

  summaryStats?.averageAreas &&
    Object.entries(summaryStats.averageAreas).forEach(([type, area]) => {
      if (area < 300) sizeBins["<300"]++;
      else if (area <= 500) sizeBins["300-500"]++;
      else if (area <= 1000) sizeBins["500-1000"]++;
      else sizeBins[">1000"]++;
    });

  const totalSizes = Object.values(sizeBins).reduce((a, b) => a + b, 0);
  const sizePercentages = {};
  Object.keys(sizeBins).forEach((key) => {
    sizePercentages[key] =
      totalSizes > 0 ? (sizeBins[key] / totalSizes) * 100 : 0;
  });

  // ---------- Morphological Percentages ----------
  const typePercentages = {};
  Object.entries(summaryStats.typeCounts || {}).forEach(([type, count]) => {
    typePercentages[type] =
      summaryStats.totalParticles > 0 ? (count / summaryStats.totalParticles) * 100 : 0;
  });

  // ---------- Export PDF Function ----------
  const handleExportPDF = () => {
    const input = document.getElementById("reportContent");
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      if (pdfHeight < pdf.internal.pageSize.getHeight()) {
        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      } else {
        let heightLeft = pdfHeight;
        let position = 0;
        while (heightLeft > 0) {
          pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);
          heightLeft -= pdf.internal.pageSize.getHeight();
          position -= pdf.internal.pageSize.getHeight();
          if (heightLeft > 0) pdf.addPage();
        }
      }
      pdf.save("Microplastic_Report.pdf");
    });
  };

  return (
    <Layout>
      {/* Wrap entire report content in a div for PDF capture */}
      <div id="reportContent">
        {/* ---------- Header ---------- */}
        <div className="report-header">
          <h1>Microplastic Analysis Report</h1>
        </div>

        {/* ---------- Actions ---------- */}
        <div className="report-actions">
          <button className="btn" onClick={handleExportPDF}>
            Export Report
          </button>
          <button className="btn">Share Report</button>
        </div>

        {/* ---------- Overview ---------- */}
        <section className="section-card">
          <h2 className="section-title">Analysis Overview</h2>
          <div className="stats-overview">
            <div className="stat-item">
              <div className="value">{summaryStats.totalParticles}</div>
              <div className="label">Total Particles Detected</div>
            </div>
            <div className="stat-item">
              <div className="value">~656 px²</div>
              <div className="label">Average Particle Area</div>
            </div>
            <div className="stat-item">
              <div className="value">{summaryStats.mostCommon?.toUpperCase() || "N/A"}</div>
              <div className="label">Dominant Morphology</div>
            </div>
          </div>
        </section>

        {/* ---------- Morphological Summary ---------- */}
        <section className="section-card">
          <h2 className="section-title">Particle Morphological Summary</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Class</th>
                <th>Average Area (px²)</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(summaryStats.averageAreas || {}).map(([type, area]) => (
                <tr key={type}>
                  <td>{type.toUpperCase()}</td>
                  <td>~{area.toFixed(0)}</td>
                  <td>Derived from batch analysis</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* ---------- Charts ---------- */}
        <section className="section-card">
          <div className="charts-container">
            <div className="chart">
              <h3 className="chart-title">Size Distribution</h3>
              <div className="bar-chart">
                {Object.entries(sizePercentages).map(([label, percent]) => (
                  <div key={label} className="bar" style={{ height: `${percent}%` }}>
                    <div className="bar-label">{label} px²</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="chart">
              <h3 className="chart-title">Morphological Distribution</h3>
              <div className="bar-chart">
                {Object.entries(typePercentages).map(([type, percent]) => (
                  <div key={type} className="bar bar-green" style={{ height: `${percent}%` }}>
                    <div className="bar-label">{type.charAt(0).toUpperCase() + type.slice(1)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Insights ---------- */}
        <section className="section-card">
          <h2 className="section-title">AI Insights & Interpretation</h2>
          <ul className="insights-list">
            <li>
              The analysis confirms that <strong>fragments dominate</strong> the dataset with large areas (~1250 px²),
              exhibiting near-circular shapes and moderate size. matching their elongated textile morphology.
            </li>
            <li>
              <strong>Fibers</strong> matching their elongated textile morphology (~490 px²).
            </li>
            <li>
              <strong>Films</strong> show flexible, variable forms, indicating thin sheet-like particles (~820 px²).
            </li>
            <li>
              <strong>Pellets</strong> have small areas (~62 px²), suggesting spherical industrial microbeads.
            </li>
            <li>
              Overall, these quantitative shape metrics validate the model’s
              ability to distinguish between microplastic morphologies with measurable precision.
            </li>
          </ul>
        </section>

        {/* ---------- CTA ---------- */}
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <Link
            to="/upload"
            className="btn btn-primary"
            style={{ padding: "15px 40px", fontSize: "1.1em" }}
          >
            Start New Analysis
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default ReportPage;
