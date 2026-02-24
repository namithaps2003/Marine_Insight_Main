
// import React, { useState, useMemo, useEffect, useContext } from 'react';
// import Header from '../components/Header';
// import { useParams, useLocation, Link } from 'react-router-dom';
// import axios from 'axios';
// import { SummaryStatsContext } from "../context/SummaryStatsContext";
// // --- MOCK COMPONENTS ---
// const Layout = ({ children }) => <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>{children}</div>;

// const pageStyles = `
// .results-dashboard {
//     padding: 2rem;
//     max-width: 1200px;
//     margin: 0 auto;
//     display: flex;
//     flex-direction: column;
//     gap: 2rem;
// }
// .dashboard-header { text-align: center; border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; }
// .dashboard-header h1 { margin-bottom: 0.5rem; color: #2c3e50; }
// .dashboard-header p { font-size: 1.1rem; color: #7f8c8d; }

// .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; }
// .stat-card { background-color: #ffffff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05); text-align: center; }
// .stat-title { font-size: 1rem; color: #34495e; margin-bottom: 0.75rem; font-weight: 600; }
// .stat-value { font-size: 2.5rem; font-weight: 700; color: #2980b9; white-space: nowrap; }
// .stat-unit { font-size: 1rem; color: #7f8c8d; margin-left: 0.25rem; }

// /* Ecological Highlight Card */
// .research-summary-card {
//     background: #fff;
//     border-left: 8px solid #0077be;
//     padding: 20px;
//     border-radius: 8px;
//     box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
// }

// .details-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; }
// .results-card { background-color: #ffffff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05); }
// .card-title { margin-top: 0; margin-bottom: 1rem; border-bottom: 1px solid #eee; padding-bottom: 0.5rem; }

// .summary-table { width: 100%; border-collapse: collapse; }
// .summary-table td, .summary-table th { padding: 0.75rem; text-align: left; border-bottom: 1px solid #f0f0f0; }
// .summary-table td:last-child { font-weight: 600; text-align: right; }

// .image-gallery-container {
//     display: grid;
//     grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
//     gap: 1rem;
//     max-height: 500px;
//     overflow-y: auto;
//     padding: 1rem;
//     border: 1px solid #eee;
//     border-radius: 4px;
// }
// .gallery-item { text-align: center; cursor: pointer; transition: transform 0.2s; border-radius: 4px; }
// .gallery-item:hover { transform: scale(1.05); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
// .gallery-item img { width: 100%; height: auto; display: block; border-radius: 4px; }

// .modal-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background-color: rgba(0, 0, 0, 0.8); display: flex; justify-content: center; align-items: center; z-index: 1000; backdrop-filter: blur(5px); }
// .modal-content { position: relative; padding: 20px; background: white; border-radius: 8px; max-width: 90vw; max-height: 95vh; overflow-y: auto; }
// .modal-content img { max-width: 100%; max-height: 50vh; display: block; margin: 0 auto; border-radius: 4px; }
// .close-button { position: absolute; top: 5px; right: 10px; background: none; border: none; font-size: 2.5rem; cursor: pointer; }

// .actions-panel { display: flex; justify-content: center; gap: 1rem; padding-top: 1rem; }
// .btn { padding: 0.75rem 1.5rem; border: none; border-radius: 5px; font-size: 1rem; cursor: pointer; text-decoration: none; font-weight: 600; }
// .btn-primary { background-color: #3498db; color: white; }
// .btn-secondary { background-color: #bdc3c7; color: #2c3e50; }
// `;


// const ImageModal = ({ image, onClose }) => {
//     if (!image) return null;

//     return (
//         <div className="modal-overlay" onClick={onClose} style={{ cursor: 'zoom-out' }}>
//             <div 
//                 className="modal-content" 
//                 onClick={(e) => e.stopPropagation()} 
//                 style={{ 
//                     background: 'transparent', 
//                     boxShadow: 'none', 
//                     padding: 0,
//                     maxWidth: '90vw'
//                 }}
//             >
//                 <button 
//                     className="close-button" 
//                     onClick={onClose} 
//                     style={{ color: 'white', top: '-40px', right: '0' }}
//                 >
//                     &times;
//                 </button>
                
//                 {/* Displaying only the image with its AI annotations. 
//                    This satisfies the Imaging Standards by providing a clear view 
//                    of the distinct morphologies[cite: 11, 15].
//                 */}
//                 <img 
//                     src={image.annotated_image || image.annotated_image_base64} 
//                     alt="Analyzed Microplastic" 
//                     style={{ 
//                         width: '100%', 
//                         height: 'auto', 
//                         display: 'block', 
//                         borderRadius: '8px',
//                         boxShadow: '0 0 20px rgba(0,0,0,0.5)'
//                     }} 
//                 />
//             </div>
//         </div>
//     );
// };

// const StatCard = ({ title, value, unit = '' }) => (
//     <div className="stat-card">
//         <h3 className="stat-title">{title}</h3>
//         <p className="stat-value">{value} <span className="stat-unit">{unit}</span></p>
//     </div>
// );

// const SummaryTable = ({ counts, total }) => (
//     <div className="results-card">
//         <h3 className="card-title">Particle Count Breakdown</h3>
//         <table className="summary-table">
//             <tbody>
//                 {Object.entries(counts).map(([type, count]) => (
//                     <tr key={type}>
//                         <td>{type.charAt(0).toUpperCase() + type.slice(1)}</td>
//                         <td>{count}</td>
//                     </tr>
//                 ))}
//                 <tr style={{ fontWeight: 'bold', borderTop: '2px solid #eee' }}>
//                     <td>Total Detected</td>
//                     <td>{total}</td>
//                 </tr>
//             </tbody>
//         </table>
//     </div>
// );

// const AverageAreaList = ({ areas }) => (
//     <div className="results-card">
//         <h3 className="card-title">Average Area by Class</h3>
//         <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
//             {Object.entries(areas).map(([type, area]) => (
//                 area > 0 && (
//                     <div key={type} style={{ display: 'flex', justifyContent: 'space-between' }}>
//                         <span>{type.charAt(0).toUpperCase() + type.slice(1)}</span>
//                         <span style={{ fontWeight: 600 }}>~{area.toFixed(0)} px²</span>
//                     </div>
//                 )
//             ))}
//         </div>
//     </div>
// );

// const ImageGallery = ({ images, onImageSelect }) => (
//     <div className="results-card">
//         <h3 className="card-title">Analyzed Images</h3>
//         <div className="image-gallery-container">
//             {images.map((image, index) => (
//                 <div key={image.db_id || index} className="gallery-item" onClick={() => onImageSelect(image)}>
//                     <img src={image.annotated_image || image.annotated_image_base64} alt={image.filename} />
//                     <p style={{ fontSize: '0.8rem', marginTop: '5px' }}>{image.filename}</p>
//                 </div>
//             ))}
//         </div>
//     </div>
// );

// // --- MAIN PAGE COMPONENT ---
// const ResultsPage = () => {
//     const { id } = useParams();
//     const location = useLocation();
//     const [data, setData] = useState(location.state?.analysisData || null);
//     const [loading, setLoading] = useState(!data);
//     const { setSummaryStats } = useContext(SummaryStatsContext);
//     const [selectedImage, setSelectedImage] = useState(null);

//     useEffect(() => {
//         if (!data) {
//             setLoading(true);
//             axios.get(`http://127.0.0.1:8000/api/batch/${id}/`)
//                 .then(res => {
//                     console.log("API Response:", res.data);
//                     setData(res.data);
//                 })
//                 .catch(err => console.error("API error:", err))
//                 .finally(() => setLoading(false));
//         }
//     }, [id, data]);

   
//     const summaryStats = useMemo(() => {
//         if (!data || !data.results) return null;

//         // Use lowercase keys as the standard
//         const typeCounts = { fiber: 0, pellet: 0, fragment: 0, film: 0 };
//         const areaSums = { fiber: 0, pellet: 0, fragment: 0, film: 0 };
//         let totalParticles = 0;
//         let globalResearchContext = "";

//         data.results.forEach(res => {
//             (res.detection_details || []).forEach(d => {

//                 const t = d.type.trim().toLowerCase();

//                 if (typeCounts.hasOwnProperty(t)) {
//                     typeCounts[t]++;
//                     areaSums[t] += d.area || 0;
//                     totalParticles++;

//                     // Capture first substantial research text
//                     if (!globalResearchContext && d.risk && d.risk.length > 50) {
//                         globalResearchContext = d.risk;
//                     }
//                 } else {
//                     // DEBUG: Log if the AI is sending labels that aren't in your list
//                     console.warn(`Unrecognized particle type: "${t}"`);
//                 }
//             });
//         });


//         const averageAreas = {};
//         Object.keys(typeCounts).forEach(type => {
//             averageAreas[type] = typeCounts[type] > 0 ? areaSums[type] / typeCounts[type] : 0;
//         });

//         // 2. TIE-BREAKER FIX: Ensure it doesn't default to 'film' if all counts are zero
//         const getMostCommon = () => {
//             if (totalParticles === 0) return 'N/A';

//             return Object.keys(typeCounts).reduce((a, b) => {
//                 // Only update 'a' if 'b' is strictly greater
//                 return typeCounts[b] > typeCounts[a] ? b : a;
//             });
//         };

//         return {
//             imageCount: data.results.length,
//             totalParticles,
//             typeCounts,
//             averageAreas,
//             mostCommon: getMostCommon(),
//             batchResearch: globalResearchContext || "No specific scientific context retrieved."
//         };
//     }, [data]);
//     useEffect(() => {
//         if (summaryStats) {
//             setSummaryStats(summaryStats);
//         }
//     }, [summaryStats, setSummaryStats]);

//     if (loading) return <Layout><div style={{ padding: '50px', textAlign: 'center' }}>Loading Analysis...</div></Layout>;

//     const handleExportCSV = () => {
//         if (!data || !data.results) {
//             alert("No data available to export.");
//             return;
//         }

//         // 1. Define CSV Headers
//         const headers = ["Particle_ID", "Image_Source", "Classification", "Area_px2", "Risk_Level", "Trophic_Impact"];

//         // 2. Map detection details from all images into a flat array
//         const rows = [];
//         data.results.forEach((img) => {
//             (img.detection_details || []).forEach((det, index) => {
//                 rows.push([
//                     `${img.db_id || 'IMG'}-${index + 1}`, // Unique ID
//                     `"${img.filename}"`,                  // File source
//                     `"${det.type}"`,                      // Particle type
//                     det.area ? det.area.toFixed(2) : 0,   // Size
//                     `"${det.risk?.replace(/"/g, '""')}"`, // Escape quotes in text
//                     `"${det.trophic}"`                    // Ecological impact
//                 ]);
//             });
//         });

        
//         const csvContent = [
//             headers.join(","),
//             ...rows.map(r => r.join(","))
//         ].join("\n");

        
//         const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//         const url = URL.createObjectURL(blob);
//         const link = document.createElement("a");
//         link.setAttribute("href", url);
//         link.setAttribute("download", `Microplastic_Batch_Analysis_${id}.csv`);
//         document.body.appendChild(link);
//         link.click();
//         document.body.removeChild(link);
//     };

//     return (
//         <Layout>
//             <Header type="main" />
//             <style>{pageStyles}</style>
//             <div className="results-dashboard">
//                 <header className="dashboard-header">
//                     <h1>Batch Analysis Report</h1>
//                     <p>Batch ID: {id}</p>
//                 </header>

//                 {summaryStats && (
//                     <>
//                         {/* --- ECOLOGICAL INTERFERENCE (PDF RESEARCH) SECTION --- */}
//                         <div className="research-summary-card">
//                             <h3 style={{ margin: '0 0 10px 0', color: '#005a8d' }}>🔬 RAG Scientific Context (from Research PDFs)</h3>
//                             <p style={{ fontSize: '1.05rem', lineHeight: '1.6', color: '#34495e', fontStyle: 'italic' }}>
//                                 "{summaryStats.batchResearch}"
//                             </p>
//                             <div style={{ marginTop: '10px', display: 'flex', gap: '15px' }}>
//                                 <span style={{ background: '#e74c3c', color: 'white', padding: '4px 10px', borderRadius: '4px', fontSize: '0.8rem' }}>
//                                     OVERALL RISK: {data.overall_risk || 'HIGH'}
//                                 </span>
//                             </div>
//                         </div>

//                         <div className="stats-grid">
//                             <StatCard title="Images Analyzed" value={summaryStats.imageCount} />
//                             <StatCard title="Total Particles" value={summaryStats.totalParticles} />
//                             <StatCard title="Most Common" value={summaryStats.mostCommon.toUpperCase()} />
//                         </div>

//                         <div className="details-grid">
//                             <SummaryTable counts={summaryStats.typeCounts} total={summaryStats.totalParticles} />
//                             <AverageAreaList areas={summaryStats.averageAreas} />
//                         </div>
//                     </>
//                 )}

//                 {data?.results && <ImageGallery images={data.results} onImageSelect={setSelectedImage} />}
//                 {/* 
//                 <div className="actions-panel">
//                     <button className="btn btn-secondary" onClick={() => window.print()}>Print Report</button>
//                     <Link to="/report" className="btn btn-primary">Download CSV Data</Link>
//                 </div> */}
//                <div className="actions-panel">
//     {/* This button triggers the browser's print-to-PDF dialog */}
//     <button className="btn btn-secondary" onClick={() => window.print()}>
//         Print Report
//     </button>

//     {/* CHANGE: Use a button with onClick instead of a Link */}
//     <button className="btn btn-primary" onClick={handleExportCSV}>
//         Download CSV Data
//     </button>
// </div>
//             </div>

//             <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
//         </Layout>
//     );
// };

// export default ResultsPage;


// import React, { useState, useMemo, useEffect, useContext } from 'react';
// import { useParams, useLocation } from 'react-router-dom';
// import axios from 'axios';
// import Header from '../components/Header';
// import { SummaryStatsContext } from "../context/SummaryStatsContext";

// // --- MOCK COMPONENTS ---
// const Layout = ({ children }) => (
//     <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
//         {children}
//     </div>
// );

// const pageStyles = `
// .results-dashboard { padding: 2rem; max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 2rem; }
// .dashboard-header { text-align: center; border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; }
// .dashboard-header h1 { margin-bottom: 0.5rem; color: #2c3e50; }
// .dashboard-header p { font-size: 1.1rem; color: #7f8c8d; }
// .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; }
// .stat-card { background-color: #ffffff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05); text-align: center; }
// .stat-title { font-size: 1rem; color: #34495e; margin-bottom: 0.75rem; font-weight: 600; }
// .stat-value { font-size: 2.5rem; font-weight: 700; color: #2980b9; white-space: nowrap; }
// .stat-unit { font-size: 1rem; color: #7f8c8d; margin-left: 0.25rem; }
// .research-summary-card { background: #fff; border-left: 8px solid #0077be; padding: 20px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05); }
// .details-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; }
// .results-card { background-color: #ffffff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05); }
// .card-title { margin-top: 0; margin-bottom: 1rem; border-bottom: 1px solid #eee; padding-bottom: 0.5rem; }
// .summary-table { width: 100%; border-collapse: collapse; }
// .summary-table td, .summary-table th { padding: 0.75rem; text-align: left; border-bottom: 1px solid #f0f0f0; }
// .summary-table td:last-child { font-weight: 600; text-align: right; }
// .image-gallery-container { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; max-height: 500px; overflow-y: auto; padding: 1rem; border: 1px solid #eee; border-radius: 4px; }
// .gallery-item { text-align: center; cursor: pointer; transition: transform 0.2s; border-radius: 4px; }
// .gallery-item:hover { transform: scale(1.05); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
// .gallery-item img { width: 100%; height: auto; display: block; border-radius: 4px; }
// .modal-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background-color: rgba(0, 0, 0, 0.8); display: flex; justify-content: center; align-items: center; z-index: 1000; backdrop-filter: blur(5px); }
// .modal-content { position: relative; background: transparent; max-width: 90vw; }
// .modal-content img { width: 100%; height: auto; border-radius: 8px; box-shadow: 0 0 20px rgba(0,0,0,0.5); }
// .close-button { position: absolute; top: -40px; right: 0; background: none; border: none; font-size: 2.5rem; cursor: pointer; color: white; }
// .actions-panel { display: flex; justify-content: center; gap: 1rem; padding-top: 1rem; }
// .btn { padding: 0.75rem 1.5rem; border: none; border-radius: 5px; font-size: 1rem; cursor: pointer; text-decoration: none; font-weight: 600; }
// .btn-primary { background-color: #3498db; color: white; }
// .btn-secondary { background-color: #bdc3c7; color: #2c3e50; }
// `;

// // --- UI COMPONENTS ---
// const ImageModal = ({ image, onClose }) => {
//     if (!image) return null;
//     return (
//         <div className="modal-overlay" onClick={onClose}>
//             <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//                 <button className="close-button" onClick={onClose}>&times;</button>
//                 <img src={image.annotated_image} alt="Analysis Result" />
//             </div>
//         </div>
//     );
// };

// const StatCard = ({ title, value, unit = '' }) => (
//     <div className="stat-card">
//         <h3 className="stat-title">{title}</h3>
//         <p className="stat-value">{value} <span className="stat-unit">{unit}</span></p>
//     </div>
// );

// const SummaryTable = ({ counts, total }) => (
//     <div className="results-card">
//         <h3 className="card-title">Particle Count Breakdown</h3>
//         <table className="summary-table">
//             <tbody>
//                 {Object.entries(counts).map(([type, count]) => (
//                     <tr key={type}>
//                         <td>{type.charAt(0).toUpperCase() + type.slice(1)}</td>
//                         <td>{count}</td>
//                     </tr>
//                 ))}
//                 <tr style={{ fontWeight: 'bold', borderTop: '2px solid #eee' }}>
//                     <td>Total Detected</td>
//                     <td>{total}</td>
//                 </tr>
//             </tbody>
//         </table>
//     </div>
// );

// const ImageGallery = ({ images, onImageSelect }) => (
//     <div className="results-card">
//         <h3 className="card-title">Analyzed Images</h3>
//         <div className="image-gallery-container">
//             {images.map((image, index) => (
//                 <div key={image.db_id || index} className="gallery-item" onClick={() => onImageSelect(image)}>
//                     <img src={image.annotated_image} alt={image.filename} />
//                     <p style={{ fontSize: '0.8rem', marginTop: '5px' }}>{image.filename}</p>
//                 </div>
//             ))}
//         </div>
//     </div>
// );

// // --- MAIN PAGE COMPONENT ---
// const ResultsPage = () => {
//     const { id } = useParams();
//     const location = useLocation();
//     const [data, setData] = useState(location.state?.analysisData || null);
//     const [loading, setLoading] = useState(!data);
//     const { setSummaryStats } = useContext(SummaryStatsContext);
//     const [selectedImage, setSelectedImage] = useState(null);

//     useEffect(() => {
//         if (!data) {
//             setLoading(true);
//             axios.get(`http://127.0.0.1:8000/api/batch/${id}/`)
//                 .then(res => setData(res.data))
//                 .catch(err => console.error("API error:", err))
//                 .finally(() => setLoading(false));
//         }
//     }, [id, data]);

//     const summaryStats = useMemo(() => {
//     if (!data || !data.results) return null;

//     const typeCounts = { fiber: 0, pellet: 0, fragment: 0, film: 0 };
//     let totalParticles = 0;

//     data.results.forEach(res => {
//         // Use the detailed list instead of just the dominant shape
//         if (res.detection_details) {
//             res.detection_details.forEach(item => {
//                 const type = item.type?.toLowerCase();
//                 if (typeCounts.hasOwnProperty(type)) {
//                     typeCounts[type]++;
//                     totalParticles++;
//                 }
//             });
//         }
//     });

//     return {
//         imageCount: data.results.length,
//         totalParticles,
//         typeCounts,
//         mostCommon: totalParticles > 0 
//             ? Object.keys(typeCounts).reduce((a, b) => typeCounts[b] > typeCounts[a] ? b : a) 
//             : "N/A",
//         batchResearch: data.results[0]?.scientific_report || "No report generated."
//     };
// }, [data]);

//     useEffect(() => {
//         if (summaryStats) setSummaryStats(summaryStats);
//     }, [summaryStats, setSummaryStats]);

//     const handleExportCSV = () => {
//         if (!data?.results) return alert("No data to export.");
//         const headers = ["Image", "Total_Detections", "Dominant_Shape", "Hazard_Score", "Risk_Level"];
//         const rows = data.results.map(img => [
//             `"${img.filename}"`,
//             img.total_detections,
//             `"${img.hazard_metrics?.dominant_shape}"`,
//             img.hazard_metrics?.aggregated_hazard_score,
//             `"${img.risk_level}"`
//         ]);

//         const csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
//         const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//         const url = URL.createObjectURL(blob);
//         const link = document.createElement("a");
//         link.href = url;
//         link.download = `Analysis_Batch_${id}.csv`;
//         link.click();
//     };

//     if (loading) return <Layout><div style={{ padding: '50px', textAlign: 'center' }}>Loading Analysis...</div></Layout>;

//     return (
//         <Layout>
//             <Header type="main" />
//             <style>{pageStyles}</style>
//             <div className="results-dashboard">
//                 <header className="dashboard-header">
//                     <h1>Batch Analysis Report</h1>
//                     <p>Batch ID: {id}</p>
//                 </header>

//                 {summaryStats && (
//                     <>
//                         <div className="research-summary-card">
//                             <h3 style={{ margin: '0 0 10px 0', color: '#005a8d' }}>🔬 Scientific Context & Errors</h3>
//                             <p style={{ fontSize: '1.05rem', lineHeight: '1.6', color: '#34495e', fontStyle: 'italic' }}>
//                                 {summaryStats.batchResearch}
//                             </p>
//                             <span style={{ background: '#e74c3c', color: 'white', padding: '4px 10px', borderRadius: '4px', fontSize: '0.8rem' }}>
//                                 OVERALL STATUS: {data.overall_status || 'Analyzed'}
//                             </span>
//                         </div>

//                         <div className="stats-grid">
//                             <StatCard title="Images Analyzed" value={summaryStats.imageCount} />
//                             <StatCard title="Total Particles" value={summaryStats.totalParticles} />
//                             <StatCard title="Dominant Type" value={summaryStats.mostCommon.toUpperCase()} />
//                         </div>

//                         <div className="details-grid">
//                             <SummaryTable counts={summaryStats.typeCounts} total={summaryStats.totalParticles} />
//                             <div className="results-card">
//                                 <h3 className="card-title">Risk Assessment</h3>
//                                 <p><strong>Average Hazard Score:</strong> {data.results?.[0]?.hazard_metrics?.aggregated_hazard_score || "N/A"}</p>
//                                 <p><strong>Risk Level:</strong> {data.results?.[0]?.risk_level || "LOW"}</p>
//                             </div>
//                         </div>
//                     </>
//                 )}

//                 {data?.results && <ImageGallery images={data.results} onImageSelect={setSelectedImage} />}

//                 <div className="actions-panel">
//                     <button className="btn btn-secondary" onClick={() => window.print()}>Print Report</button>
//                     <button className="btn btn-primary" onClick={handleExportCSV}>Download CSV Data</button>
//                 </div>
//             </div>

//             <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
//         </Layout>
//     );
// };

// export default ResultsPage;

// import React, { useState, useMemo, useEffect, useContext } from 'react';
// import { useParams, useLocation } from 'react-router-dom';
// import axios from 'axios';
// import Header from '../components/Header';
// import { SummaryStatsContext } from "../context/SummaryStatsContext";

// // ---------- LAYOUT ----------
// const Layout = ({ children }) => (
//     <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
//         {children}
//     </div>
// );

// // ---------- STYLES ----------
// const pageStyles = `
// .results-dashboard { padding: 2rem; max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 2rem; }
// .dashboard-header { text-align: center; border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; }
// .dashboard-header h1 { margin-bottom: 0.5rem; color: #2c3e50; }
// .dashboard-header p { font-size: 1.1rem; color: #7f8c8d; }

// .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; }
// .stat-card { background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.05); text-align: center; }
// .stat-title { font-size: 1rem; color: #34495e; margin-bottom: 0.5rem; font-weight: 600; }
// .stat-value { font-size: 2.2rem; font-weight: 700; color: #2980b9; }

// .research-summary-card {
//     background: #fff;
//     border-left: 8px solid #0077be;
//     padding: 20px;
//     border-radius: 8px;
//     box-shadow: 0 4px 8px rgba(0,0,0,0.05);
// }

// .details-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem; }
// .results-card { background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.05); }
// .card-title { margin-bottom: 1rem; border-bottom: 1px solid #eee; padding-bottom: 0.5rem; }

// .summary-table { width: 100%; border-collapse: collapse; }
// .summary-table td { padding: 0.7rem; border-bottom: 1px solid #f0f0f0; }
// .summary-table td:last-child { font-weight: 600; text-align: right; }
// .summary-table tr:nth-child(even) { background-color: #f9fbfd; }

// .image-gallery-container {
//     display: grid;
//     grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
//     gap: 1rem;
//     max-height: 500px;
//     overflow-y: auto;
// }
// .gallery-item { cursor: pointer; transition: transform 0.2s; }
// .gallery-item:hover { transform: scale(1.05); }
// .gallery-item img { width: 100%; border-radius: 6px; }

// .modal-overlay {
//     position: fixed;
//     inset: 0;
//     background: rgba(0,0,0,0.85);
//     display: flex;
//     justify-content: center;
//     align-items: center;
//     z-index: 999;
// }
// .modal-content img {
//     max-width: 90vw;
//     max-height: 90vh;
//     border-radius: 8px;
// }
// .close-button {
//     position: absolute;
//     top: 20px;
//     right: 30px;
//     font-size: 2rem;
//     background: none;
//     border: none;
//     color: white;
//     cursor: pointer;
// }
// .actions-panel { display: flex; justify-content: center; gap: 1rem; }
// .btn { padding: 0.7rem 1.4rem; border: none; border-radius: 5px; cursor: pointer; font-weight: 600; }
// .btn-primary { background: #3498db; color: white; }
// .btn-secondary { background: #bdc3c7; }
// `;

// // ---------- COMPONENTS ----------
// const ImageModal = ({ image, onClose }) => {
//     if (!image) return null;
//     const src = image.annotated_image || image.annotated_image_base64;
//     return (
//         <div className="modal-overlay" onClick={onClose}>
//             <button className="close-button" onClick={onClose}>×</button>
//             <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//                 <img src={src} alt="Analyzed Result" />
//             </div>
//         </div>
//     );
// };

// const StatCard = ({ title, value }) => (
//     <div className="stat-card">
//         <h3 className="stat-title">{title}</h3>
//         <p className="stat-value">{value}</p>
//     </div>
// );

// const SummaryTable = ({ counts, total }) => (
//     <div className="results-card">
//         <h3 className="card-title">Particle Count Breakdown</h3>
//         <table className="summary-table">
//             <tbody>
//                 {Object.entries(counts).map(([type, count]) => (
//                     <tr key={type}>
//                         <td>{type.toUpperCase()}</td>
//                         <td>{count}</td>
//                     </tr>
//                 ))}
//                 <tr style={{ fontWeight: 'bold' }}>
//                     <td>Total Particles</td>
//                     <td>{total}</td>
//                 </tr>
//             </tbody>
//         </table>
//     </div>
// );

// // ⭐ NEW TABLE COMPONENT (YOUR REQUIRED FIX)
// const AreaBreakdownTable = ({ analytics }) => (
//     <div className="results-card">
//         <h3 className="card-title">Particle Area Breakdown</h3>
//         <table className="summary-table">
//             <tbody>
//                 <tr>
//                     <td>Fiber</td>
//                     <td>{analytics.areaByType.fiber.toFixed(2)}</td>
//                 </tr>
//                 <tr>
//                     <td>Fragment </td>
//                     <td>{analytics.areaByType.fragment.toFixed(2)}</td>
//                 </tr>
//                 <tr>
//                     <td>Film </td>
//                     <td>{analytics.areaByType.film.toFixed(2)}</td>
//                 </tr>
//                 <tr>
//                     <td>Pellet </td>
//                     <td>{analytics.areaByType.pellet.toFixed(2)}</td>
//                 </tr>
//                 <tr style={{ fontWeight: "bold" }}>
//                     <td>Total Area </td>
//                     <td>{analytics.totalArea} </td>
//                 </tr>
//                 {/* <tr>
//                     <td>Average Particle Area</td>
//                     <td>{analytics.avgArea} px²</td>
//                 </tr>
//                 <tr>
//                     <td>Largest Particle Area</td>
//                     <td>{analytics.maxArea} px²</td>
//                 </tr> */}
//             </tbody>
//         </table>
//     </div>
// );

// const ImageGallery = ({ images, onImageSelect }) => (
//     <div className="results-card">
//         <h3 className="card-title">Analyzed Images</h3>
//         <div className="image-gallery-container">
//             {images.map((img, i) => {
//                 const src = img.annotated_image || img.annotated_image_base64;
//                 return (
//                     <div key={img.db_id || i} className="gallery-item" onClick={() => onImageSelect(img)}>
//                         <img src={src} alt={img.filename || "analysis"} />
//                         <p style={{ fontSize: '0.8rem' }}>{img.filename}</p>
//                     </div>
//                 );
//             })}
//         </div>
//     </div>
// );

// // ---------- MAIN PAGE ----------
// const ResultsPage = () => {
//     const { id } = useParams();
//     const location = useLocation();
//     const [data, setData] = useState(location.state?.analysisData || null);
//     const [loading, setLoading] = useState(!data);
//     const [selectedImage, setSelectedImage] = useState(null);
//     const { setSummaryStats } = useContext(SummaryStatsContext);

//     useEffect(() => {
//         if (!data && id) {
//             setLoading(true);
//             axios.get(`http://127.0.0.1:8000/api/batch/${id}/`)
//                 .then(res => setData(res.data))
//                 .catch(err => console.error("API Error:", err))
//                 .finally(() => setLoading(false));
//         }
//     }, [id, data]);

//     const analytics = useMemo(() => {
//         if (!data?.results) return null;

//         const typeCounts = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
//         const areaByType = { fiber: 0, fragment: 0, film: 0, pellet: 0 };

//         let totalParticles = 0;
//         let totalArea = 0;
//         let maxArea = 0;

//         data.results.forEach(img => {
//             (img.detection_details || []).forEach(det => {
//                 const type = (det.type || "").toLowerCase();
//                 const area = Number(det.area) || 0;

//                 if (typeCounts.hasOwnProperty(type)) {
//                     typeCounts[type]++;
//                     areaByType[type] += area;
//                     totalParticles++;
//                 }

//                 totalArea += area;
//                 if (area > maxArea) maxArea = area;
//             });
//         });

//         const avgArea = totalParticles ? (totalArea / totalParticles) : 0;

//         const mostCommon =
//             totalParticles === 0
//                 ? "N/A"
//                 : Object.keys(typeCounts).reduce((a, b) =>
//                     typeCounts[b] > typeCounts[a] ? b : a
//                 );

//         return {
//             imageCount: data.results.length,
//             totalParticles,
//             typeCounts,
//             areaByType,
//             totalArea: totalArea.toFixed(2),
//             avgArea: avgArea.toFixed(2),
//             maxArea: maxArea.toFixed(2),
//             mostCommon,
//             research: data.results[0]?.scientific_report || "No scientific report generated."
//         };
//     }, [data]);

//     useEffect(() => {
//         if (analytics) setSummaryStats(analytics);
//     }, [analytics, setSummaryStats]);

//     if (loading) {
//         return <Layout><div style={{ padding: 50, textAlign: "center" }}>Loading Analysis...</div></Layout>;
//     }

//     return (
//         <Layout>
//             <Header type="main" />
//             <style>{pageStyles}</style>

//             <div className="results-dashboard">
//                 <header className="dashboard-header">
//                     <h1>Batch Analysis Report</h1>
//                     <p>Batch ID: {id}</p>
//                 </header>

//                 {analytics && (
//                     <>
//                         <div className="research-summary-card">
//                             <h3>🔬 Scientific Context</h3>
//                             <p style={{ fontStyle: 'italic' }}>{analytics.research}</p>
//                         </div>

//                         <div className="stats-grid">
//                             <StatCard title="Images Analyzed" value={analytics.imageCount} />
//                             <StatCard title="Total Particles" value={analytics.totalParticles} />
//                             <StatCard title="Dominant Type" value={analytics.mostCommon.toUpperCase()} />
//                         </div>

//                         <div className="details-grid">
//                             <SummaryTable
//                                 counts={analytics.typeCounts}
//                                 total={analytics.totalParticles}
//                             />

//                             {/* ✅ TABLE VERSION OF AREA BREAKDOWN */}
//                             <AreaBreakdownTable analytics={analytics} />
//                         </div>
//                     </>
//                 )}

//                 {data?.results && (
//                     <ImageGallery
//                         images={data.results}
//                         onImageSelect={setSelectedImage}
//                     />
//                 )}

//                 <div className="actions-panel">
//                     <button className="btn btn-secondary" onClick={() => window.print()}>
//                         Print Report
//                     </button>
//                 </div>
//             </div>

//             <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
//         </Layout>
//     );
// };

// export default ResultsPage;


// import React, { useState, useMemo, useEffect, useContext, useRef } from 'react';
// import { useParams, useLocation } from 'react-router-dom';
// import axios from 'axios';
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';
// import Header from '../components/Header';
// import { SummaryStatsContext } from "../context/SummaryStatsContext";

// // ---------- LAYOUT ----------
// const Layout = ({ children }) => (
//     <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
//         {children}
//     </div>
// );

// // ---------- STYLES ----------
// const pageStyles = `
// .results-dashboard { padding: 2rem; max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 2rem; background: #f4f7f6; }
// .dashboard-header { text-align: center; border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; }
// .dashboard-header h1 { margin-bottom: 0.5rem; color: #2c3e50; }
// .dashboard-header p { font-size: 1.1rem; color: #7f8c8d; }

// .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; }
// .stat-card { background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.05); text-align: center; }
// .stat-title { font-size: 1rem; color: #34495e; margin-bottom: 0.5rem; font-weight: 600; }
// .stat-value { font-size: 2.2rem; font-weight: 700; color: #2980b9; }

// .research-summary-card {
//     background: #fff;
//     border-left: 8px solid #0077be;
//     padding: 20px;
//     border-radius: 8px;
//     box-shadow: 0 4px 8px rgba(0,0,0,0.05);
// }
// .research-summary-card p { white-space: pre-wrap; line-height: 1.6; color: #34495e; }

// .details-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem; }
// .results-card { background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.05); }
// .card-title { margin-bottom: 1rem; border-bottom: 1px solid #eee; padding-bottom: 0.5rem; }

// .summary-table { width: 100%; border-collapse: collapse; }
// .summary-table td { padding: 0.7rem; border-bottom: 1px solid #f0f0f0; }
// .summary-table td:last-child { font-weight: 600; text-align: right; }

// .image-gallery-container {
//     display: grid;
//     grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
//     gap: 1rem;
//     max-height: 500px;
//     overflow-y: auto;
// }
// .gallery-item img { width: 100%; border-radius: 6px; }

// .actions-panel { display: flex; justify-content: center; gap: 1rem; margin-top: 2rem; }
// .btn { padding: 0.8rem 1.6rem; border: none; border-radius: 5px; cursor: pointer; font-weight: 600; transition: opacity 0.2s; }
// .btn-primary { background: #27ae60; color: white; }
// .btn-secondary { background: #3498db; color: white; }
// .btn:hover { opacity: 0.9; }

// @media print {
//     .actions-panel, .image-gallery-container { display: none; }
// }
// `;

// // ---------- COMPONENTS ----------
// const AreaBreakdownTable = ({ analytics }) => (
//     <div className="results-card">
//         <h3 className="card-title">Particle Area Breakdown</h3>
//         <table className="summary-table">
//             <tbody>
//                 {Object.entries(analytics.areaByType).map(([type, area]) => (
//                     <tr key={type}>
//                         <td>{type.charAt(0).toUpperCase() + type.slice(1)}</td>
//                         <td>{area.toFixed(2)} px²</td>
//                     </tr>
//                 ))}
//                 <tr style={{ fontWeight: "bold", borderTop: "2px solid #eee" }}>
//                     <td>Total Area</td>
//                     <td>{analytics.totalArea} px²</td>
//                 </tr>
//             </tbody>
//         </table>
//     </div>
// );

// const SummaryTable = ({ counts, total }) => (
//     <div className="results-card">
//         <h3 className="card-title">Particle Count Breakdown</h3>
//         <table className="summary-table">
//             <tbody>
//                 {Object.entries(counts).map(([type, count]) => (
//                     <tr key={type}>
//                         <td>{type.toUpperCase()}</td>
//                         <td>{count}</td>
//                     </tr>
//                 ))}
//                 <tr style={{ fontWeight: 'bold', borderTop: "2px solid #eee" }}>
//                     <td>Total Particles</td>
//                     <td>{total}</td>
//                 </tr>
//             </tbody>
//         </table>
//     </div>
// );

// // ---------- MAIN PAGE ----------
// const ResultsPage = () => {
//     const { id } = useParams();
//     const location = useLocation();
//     const reportRef = useRef(null);
//     const [data, setData] = useState(location.state?.analysisData || null);
//     const [loading, setLoading] = useState(!data);
//     const [downloading, setDownloading] = useState(false);
//     const { setSummaryStats } = useContext(SummaryStatsContext);

//     useEffect(() => {
//         if (!data && id) {
//             setLoading(true);
//             axios.get(`http://127.0.0.1:8000/api/batch/${id}/`)
//                 .then(res => setData(res.data))
//                 .catch(err => console.error("API Error:", err))
//                 .finally(() => setLoading(false));
//         }
//     }, [id, data]);

//     const analytics = useMemo(() => {
//         if (!data?.results) return null;
//         const typeCounts = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
//         const areaByType = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
//         let totalParticles = 0, totalArea = 0;

//         data.results.forEach(img => {
//             (img.detection_details || []).forEach(det => {
//                 const type = (det.type || "").toLowerCase();
//                 const area = Number(det.area) || 0;
//                 if (typeCounts.hasOwnProperty(type)) {
//                     typeCounts[type]++;
//                     areaByType[type] += area;
//                     totalParticles++;
//                 }
//                 totalArea += area;
//             });
//         });

//         return {
//             imageCount: data.results.length,
//             totalParticles,
//             typeCounts,
//             areaByType,
//             totalArea: totalArea.toFixed(2),
//             mostCommon: totalParticles === 0 ? "N/A" : Object.keys(typeCounts).reduce((a, b) => typeCounts[b] > typeCounts[a] ? b : a),
//             research: data.results[0]?.scientific_report || "No scientific report generated."
//         };
//     }, [data]);

//     useEffect(() => {
//         if (analytics) setSummaryStats(analytics);
//     }, [analytics, setSummaryStats]);

//     const handleDownloadPDF = async () => {
//         setDownloading(true);
//         const element = reportRef.current;
//         const canvas = await html2canvas(element, { scale: 2, useCORS: true });
//         const imgData = canvas.toDataURL('image/png');
        
//         const pdf = new jsPDF('p', 'mm', 'a4');
//         const pdfWidth = pdf.internal.pageSize.getWidth();
//         const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        
//         pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
//         pdf.save(`Analysis_Report_${id}.pdf`);
//         setDownloading(false);
//     };

//     if (loading) return <Layout><div style={{ padding: 50, textAlign: "center" }}>Loading Analysis...</div></Layout>;

//     return (
//         <Layout>
//             <Header type="main" />
//             <style>{pageStyles}</style>

//             <div className="results-dashboard" ref={reportRef}>
//                 <header className="dashboard-header">
//                     <h1>Batch Analysis Report</h1>
//                     <p>Batch ID: {id}</p>
//                 </header>

//                 {analytics && (
//                     <>
//                         <div className="research-summary-card">
//                             <h3>🔬 Scientific Context</h3>
//                             <p>{analytics.research}</p>
//                         </div>

//                         <div className="stats-grid">
//                             <StatCard title="Images Analyzed" value={analytics.imageCount} />
//                             <StatCard title="Total Particles" value={analytics.totalParticles} />
//                             <StatCard title="Dominant Type" value={analytics.mostCommon.toUpperCase()} />
//                         </div>

//                         <div className="details-grid">
//                             <SummaryTable counts={analytics.typeCounts} total={analytics.totalParticles} />
//                             <AreaBreakdownTable analytics={analytics} />
//                         </div>
//                     </>
//                 )}
//             </div>

//             <div className="actions-panel">
//                 <button className="btn btn-primary" onClick={handleDownloadPDF} disabled={downloading}>
//                     {downloading ? "Generating PDF..." : "Download PDF Report"}
//                 </button>
//                 <button className="btn btn-secondary" onClick={() => window.print()}>
//                     Print Report
//                 </button>
//             </div>
//         </Layout>
//     );
// };

// const StatCard = ({ title, value }) => (
//     <div className="stat-card">
//         <h3 className="stat-title">{title}</h3>
//         <p className="stat-value">{value}</p>
//     </div>
// );

// export default ResultsPage;


// import React, { useState, useMemo, useEffect, useContext, useRef } from 'react';
// import { useParams, useLocation } from 'react-router-dom';
// import axios from 'axios';
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';
// import Header from '../components/Header';
// import { SummaryStatsContext } from "../context/SummaryStatsContext";

// // ---------- LAYOUT ----------
// const Layout = ({ children }) => (
//     <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
//         {children}
//     </div>
// );

// // ---------- STYLES ----------
// const pageStyles = `
// .results-dashboard { 
//     padding: 2rem; 
//     max-width: 1200px; 
//     margin: 0 auto; 
//     display: flex; 
//     flex-direction: column; 
//     gap: 2rem; 
//     background: #f4f7f6; /* Dashboard Background */
// }

// /* Ensure a clean white background during PDF capture */
// .pdf-export-mode { background: #ffffff !important; padding: 20px; }

// .dashboard-header { text-align: center; border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; }
// .dashboard-header h1 { margin-bottom: 0.5rem; color: #2c3e50; }
// .dashboard-header p { font-size: 1.1rem; color: #7f8c8d; }

// .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; }
// .stat-card { background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.05); text-align: center; }
// .stat-title { font-size: 1rem; color: #34495e; margin-bottom: 0.5rem; font-weight: 600; }
// .stat-value { font-size: 2.2rem; font-weight: 700; color: #2980b9; }

// .research-summary-card {
//     background: #fff;
//     border-left: 8px solid #0077be;
//     padding: 20px;
//     border-radius: 8px;
//     box-shadow: 0 4px 8px rgba(0,0,0,0.05);
// }
// .research-summary-card p { white-space: pre-wrap; line-height: 1.6; color: #34495e; font-size: 0.95rem; }

// .details-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem; }
// .results-card { background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.05); }
// .card-title { margin-bottom: 1rem; border-bottom: 1px solid #eee; padding-bottom: 0.5rem; color: #2c3e50; }

// .summary-table { width: 100%; border-collapse: collapse; }
// .summary-table td { padding: 0.7rem; border-bottom: 1px solid #f0f0f0; color: #444; }
// .summary-table td:last-child { font-weight: 600; text-align: right; }
// .summary-table tr:nth-child(even) { background-color: #f9fbfd; }

// .actions-panel { display: flex; justify-content: center; gap: 1rem; margin-top: 2rem; padding-bottom: 3rem; }
// .btn { padding: 0.8rem 1.6rem; border: none; border-radius: 5px; cursor: pointer; font-weight: 600; transition: all 0.2s; }
// .btn-primary { background: #27ae60; color: white; }
// .btn-secondary { background: #3498db; color: white; }
// .btn:disabled { background: #bdc3c7; cursor: not-allowed; }
// .btn:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }

// @media print {
//     .actions-panel { display: none; }
// }
// `;

// // ---------- COMPONENTS ----------
// const StatCard = ({ title, value }) => (
//     <div className="stat-card">
//         <h3 className="stat-title">{title}</h3>
//         <p className="stat-value">{value}</p>
//     </div>
// );

// const SummaryTable = ({ counts, total }) => (
//     <div className="results-card">
//         <h3 className="card-title">Particle Count Breakdown</h3>
//         <table className="summary-table">
//             <tbody>
//                 {Object.entries(counts).map(([type, count]) => (
//                     <tr key={type}>
//                         <td>{type.toUpperCase()}</td>
//                         <td>{count}</td>
//                     </tr>
//                 ))}
//                 <tr style={{ fontWeight: 'bold', borderTop: "2px solid #eee" }}>
//                     <td>Total Particles</td>
//                     <td>{total}</td>
//                 </tr>
//             </tbody>
//         </table>
//     </div>
// );

// const AreaBreakdownTable = ({ analytics }) => (
//     <div className="results-card">
//         <h3 className="card-title">Particle Area Breakdown</h3>
//         <table className="summary-table">
//             <tbody>
//                 {Object.entries(analytics.areaByType).map(([type, area]) => (
//                     <tr key={type}>
//                         <td>{type.charAt(0).toUpperCase() + type.slice(1)}</td>
//                         <td>{area.toFixed(2)} px²</td>
//                     </tr>
//                 ))}
//                 <tr style={{ fontWeight: "bold", borderTop: "2px solid #eee" }}>
//                     <td>Total Area</td>
//                     <td>{analytics.totalArea} px²</td>
//                 </tr>
//             </tbody>
//         </table>
//     </div>
// );

// // ---------- MAIN PAGE ----------
// const ResultsPage = () => {
//     const { id } = useParams();
//     const location = useLocation();
//     const reportRef = useRef(null);
//     const [data, setData] = useState(location.state?.analysisData || null);
//     const [loading, setLoading] = useState(!data);
//     const [downloading, setDownloading] = useState(false);
//     const { setSummaryStats } = useContext(SummaryStatsContext);

//     useEffect(() => {
//         if (!data && id) {
//             setLoading(true);
//             axios.get(`http://127.0.0.1:8000/api/batch/${id}/`)
//                 .then(res => setData(res.data))
//                 .catch(err => console.error("API Error:", err))
//                 .finally(() => setLoading(false));
//         }
//     }, [id, data]);

//     const analytics = useMemo(() => {
//         if (!data?.results) return null;
//         const typeCounts = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
//         const areaByType = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
//         let totalParticles = 0, totalArea = 0;

//         data.results.forEach(img => {
//             (img.detection_details || []).forEach(det => {
//                 const type = (det.type || "").toLowerCase();
//                 const area = Number(det.area) || 0;
//                 if (typeCounts.hasOwnProperty(type)) {
//                     typeCounts[type]++;
//                     areaByType[type] += area;
//                     totalParticles++;
//                 }
//                 totalArea += area;
//             });
//         });

//         return {
//             imageCount: data.results.length,
//             totalParticles,
//             typeCounts,
//             areaByType,
//             totalArea: totalArea.toFixed(2),
//             mostCommon: totalParticles === 0 ? "N/A" : Object.keys(typeCounts).reduce((a, b) => typeCounts[b] > typeCounts[a] ? b : a),
//             research: data.results[0]?.scientific_report || "No scientific report generated."
//         };
//     }, [data]);

//     useEffect(() => {
//         if (analytics) setSummaryStats(analytics);
//     }, [analytics, setSummaryStats]);

//     const handleDownloadPDF = async () => {
//         setDownloading(true);
//         const element = reportRef.current;
        
//         // Temporarily add a class for clean export styling
//         element.classList.add('pdf-export-mode');

//         const canvas = await html2canvas(element, { 
//             scale: 3, // High resolution for text clarity
//             useCORS: true,
//             backgroundColor: "#ffffff" 
//         });
        
//         const imgData = canvas.toDataURL('image/png');
//         const pdf = new jsPDF('p', 'mm', 'a4');
//         const pdfWidth = pdf.internal.pageSize.getWidth();
//         const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        
//         pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
//         pdf.save(`MarineInsight_Report_Batch_${id}.pdf`);
        
//         element.classList.remove('pdf-export-mode');
//         setDownloading(false);
//     };

//     if (loading) return <Layout><div style={{ padding: 50, textAlign: "center" }}>Loading Analysis...</div></Layout>;

//     return (
//         <Layout>
//             <Header type="main" />
//             <style>{pageStyles}</style>

//             {/* Everything inside this div is captured in the PDF */}
//             <div className="results-dashboard" ref={reportRef}>
//                 <header className="dashboard-header">
//                     <h1>Batch Analysis Report</h1>
//                     <p>Batch ID: {id}</p>
//                 </header>

//                 {analytics && (
//                     <>
//                         <div className="research-summary-card">
//                             <h3>🔬 Scientific Context</h3>
//                             <p>{analytics.research}</p>
//                         </div>

//                         <div className="stats-grid">
//                             <StatCard title="Images Analyzed" value={analytics.imageCount} />
//                             <StatCard title="Total Particles" value={analytics.totalParticles} />
//                             <StatCard title="Dominant Type" value={analytics.mostCommon.toUpperCase()} />
//                         </div>

//                         <div className="details-grid">
//                             <SummaryTable 
//                                 counts={analytics.typeCounts} 
//                                 total={analytics.totalParticles} 
//                             />
//                             <AreaBreakdownTable 
//                                 analytics={analytics} 
//                             />
//                         </div>
//                     </>
//                 )}
//             </div>

//             <div className="actions-panel">
//                 <button 
//                     className="btn btn-primary" 
//                     onClick={handleDownloadPDF} 
//                     disabled={downloading}
//                 >
//                     {downloading ? "Preparing PDF..." : "Download Report PDF"}
//                 </button>
//                 <button className="btn btn-secondary" onClick={() => window.print()}>
//                     Print Report
//                 </button>
//             </div>
//         </Layout>
//     );
// };

// export default ResultsPage;



// import React, { useState, useMemo, useEffect, useContext, useRef } from 'react';
// import { useParams, useLocation } from 'react-router-dom';
// import axios from 'axios';
// import { useReactToPrint } from 'react-to-print'; // Changed from jspdf/html2canvas
// import Header from '../components/Header';
// import { SummaryStatsContext } from "../context/SummaryStatsContext";

// // ---------- STYLES ----------
// const pageStyles = `
// .results-dashboard { 
//     padding: 2rem; 
//     max-width: 1200px; 
//     margin: 0 auto; 
//     display: flex; 
//     flex-direction: column; 
//     gap: 2rem; 
//     background: #f4f7f6; 
// }

// .dashboard-header { text-align: center; border-bottom: 2px solid #3498db; padding-bottom: 1rem; }
// .dashboard-header h1 { color: #2c3e50; }

// .research-summary-card {
//     background: #fff;
//     border-left: 8px solid #0077be;
//     padding: 25px;
//     border-radius: 8px;
//     box-shadow: 0 4px 8px rgba(0,0,0,0.05);
// }
// .research-summary-card p { white-space: pre-wrap; line-height: 1.8; color: #34495e; font-size: 1rem; }

// .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
// .stat-card { background: #fff; padding: 1.5rem; border-radius: 8px; text-align: center; border: 1px solid #eee; }
// .stat-value { font-size: 2.2rem; font-weight: 700; color: #2980b9; }

// /* Side-by-side layout for tables to match image_aaf63f.png */
// .details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
// .results-card { background: #fff; padding: 1.5rem; border-radius: 8px; border: 1px solid #eee; }

// .summary-table { width: 100%; border-collapse: collapse; }
// .summary-table td { padding: 0.8rem; border-bottom: 1px solid #f0f0f0; color: #444; }
// .summary-table td:last-child { font-weight: 600; text-align: right; }
// .summary-table tr:last-child { font-weight: bold; background: #fafafa; border-top: 2px solid #eee; }

// .actions-panel { display: flex; justify-content: center; margin: 2rem 0; padding-bottom: 4rem; }
// .btn-print { background: #3498db; color: white; padding: 1rem 2rem; border-radius: 5px; font-weight: bold; cursor: pointer; border: none; }

// /* PRINT SPECIFIC STYLES - Crucial for "Getting the Full Report" */
// @media print {
//     body { background: white !important; }
//     .actions-panel, header { display: none !important; } /* Hide UI buttons in PDF */
//     .results-dashboard { padding: 0; width: 100%; }
//     .research-summary-card, .results-card { 
//         page-break-inside: avoid; /* Prevents text from being sliced across pages */
//         box-shadow: none; 
//         border: 1px solid #ddd; 
//     }
//     .details-grid { display: grid !important; grid-template-columns: 1fr 1fr !important; }
// }
// `;

// const ResultsPage = () => {
//     const { id } = useParams();
//     const location = useLocation();
//     const componentRef = useRef(null); // Ref for the printable area
//     const [data, setData] = useState(location.state?.analysisData || null);
//     const [loading, setLoading] = useState(!data);
//     const { setSummaryStats } = useContext(SummaryStatsContext);

//     // react-to-print configuration
//     const handlePrint = useReactToPrint({
//     contentRef: componentRef,
//     documentTitle: `MarineInsight_Batch_${id}`,
//     onAfterPrint: () => alert("Full Report Generated Successfully"),
// });

//     useEffect(() => {
//         if (!data && id) {
//             setLoading(true);
//             axios.get(`http://127.0.0.1:8000/api/batch/${id}/`)
//                 .then(res => setData(res.data))
//                 .catch(err => console.error("API Error:", err))
//                 .finally(() => setLoading(false));
//         }
//     }, [id, data]);

//     const analytics = useMemo(() => {
//         if (!data?.results) return null;
//         const typeCounts = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
//         const areaByType = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
//         let totalParticles = 0, totalArea = 0;

//         data.results.forEach(img => {
//             (img.detection_details || []).forEach(det => {
//                 const type = (det.type || "").toLowerCase();
//                 const area = Number(det.area) || 0;
//                 if (typeCounts.hasOwnProperty(type)) {
//                     typeCounts[type]++;
//                     areaByType[type] += area;
//                     totalParticles++;
//                 }
//                 totalArea += area;
//             });
//         });

//         return {
//             imageCount: data.results.length,
//             totalParticles,
//             typeCounts,
//             areaByType,
//             totalArea: totalArea.toFixed(2),
//             mostCommon: totalParticles === 0 ? "N/A" : Object.keys(typeCounts).reduce((a, b) => typeCounts[b] > typeCounts[a] ? b : a),
//             research: data.results[0]?.scientific_report || "Scientific data not found."
//         };
//     }, [data]);

//     useEffect(() => {
//         if (analytics) setSummaryStats(analytics);
//     }, [analytics, setSummaryStats]);

//     if (loading) return <div style={{textAlign: "center", padding: 50}}>Preparing Report...</div>;

//     return (
//         <div style={{ backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
//             <Header type="main" />
//             <style>{pageStyles}</style>

//             {/* EVERYTHING INSIDE THIS REF IS CAPTURED IN THE PDF */}
//             <div ref={componentRef}>
//                 <div className="results-dashboard">
//                     <header className="dashboard-header">
//                         <h1>Marine Insight: Batch Analysis Report</h1>
//                         <p>Batch ID: {id}</p>
//                     </header>

//                     {analytics && (
//                         <>
//                             {/* 1. Full Scientific Context - Now spans multiple pages if needed */}
//                             <div className="research-summary-card">
//                                 <h3>🔬 Scientific Context & Toxicity Analysis</h3>
//                                 <p>{analytics.research}</p>
//                             </div>

//                             {/* 2. Stat Summary */}
//                             <div className="stats-grid">
//                                 <StatCard title="Images Analyzed" value={analytics.imageCount} />
//                                 <StatCard title="Total Particles" value={analytics.totalParticles} />
//                                 <StatCard title="Dominant Type" value={analytics.mostCommon.toUpperCase()} />
//                             </div>

//                             {/* 3. Tables side-by-side */}
//                             <div className="details-grid">
//                                 <Table title="Particle Count Breakdown" data={analytics.typeCounts} total={analytics.totalParticles} />
//                                 <Table title="Particle Area Breakdown" data={analytics.areaByType} total={analytics.totalArea} unit="px²" />
//                             </div>
//                         </>
//                     )}
//                 </div>
//             </div>

//             <div className="actions-panel">
//                 <button className="btn-print" onClick={handlePrint}>
//                     Download Full PDF (Print Method)
//                 </button>
//             </div>
//         </div>
//     );
// };

// // Sub-components
// const StatCard = ({ title, value }) => (
//     <div className="stat-card">
//         <div style={{fontSize: "1rem", color: "#34495e", marginBottom: "0.5rem", fontWeight: 600}}>{title}</div>
//         <div className="stat-value">{value}</div>
//     </div>
// );

// const Table = ({ title, data, total, unit = "" }) => (
//     <div className="results-card">
//         <h3 style={{marginBottom: "1rem", borderBottom: "1px solid #eee", paddingBottom: "0.5rem"}}>{title}</h3>
//         <table className="summary-table">
//             <tbody>
//                 {Object.entries(data).map(([type, val]) => (
//                     <tr key={type}>
//                         <td>{type.toUpperCase()}</td>
//                         <td>{typeof val === 'number' ? val.toFixed(unit ? 2 : 0) : val} {unit}</td>
//                     </tr>
//                 ))}
//                 <tr>
//                     <td>TOTAL</td>
//                     <td>{total} {unit}</td>
//                 </tr>
//             </tbody>
//         </table>
//     </div>
// );

// export default ResultsPage;
// import React, { useState, useMemo, useEffect, useContext, useRef } from 'react';
// import { useParams, useLocation } from 'react-router-dom';
// import axios from 'axios';
// import { useReactToPrint } from 'react-to-print';
// import Header from '../components/Header';
// import { SummaryStatsContext } from "../context/SummaryStatsContext";

// // ---------- STYLES ----------
// const pageStyles = `
// .results-dashboard { padding: 2rem; max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 2rem; background: #f4f7f6; }
// .dashboard-header { text-align: center; border-bottom: 2px solid #3498db; padding-bottom: 1rem; }
// .dashboard-header h1 { color: #2c3e50; }

// .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
// .stat-card { background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.05); text-align: center; }
// .stat-value { font-size: 2.2rem; font-weight: 700; color: #2980b9; }

// .research-summary-card {
//     background: #fff;
//     border-left: 8px solid #0077be;
//     padding: 25px;
//     border-radius: 8px;
//     box-shadow: 0 4px 8px rgba(0,0,0,0.05);
// }
// .research-summary-card p { white-space: pre-wrap; line-height: 1.8; color: #34495e; font-size: 1rem; }

// .details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
// .results-card { background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.05); }

// .summary-table { width: 100%; border-collapse: collapse; }
// .summary-table td { padding: 0.8rem; border-bottom: 1px solid #f0f0f0; }
// .summary-table td:last-child { font-weight: 600; text-align: right; }

// .image-gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1rem; }
// .gallery-item { border: 1px solid #eee; border-radius: 8px; overflow: hidden; background: #fff; }
// .gallery-item img { width: 100%; display: block; }

// @media print {
//     body { background: white !important; }
//     .actions-panel, header { display: none !important; }
//     .results-dashboard { padding: 0; width: 100%; }
//     .research-summary-card, .results-card, .gallery-item { page-break-inside: avoid; box-shadow: none; border: 1px solid #ddd; }
// }
// `;

// const ResultsPage = () => {
//     const { id } = useParams();
//     const location = useLocation();
//     const componentRef = useRef(null);
//     const [data, setData] = useState(location.state?.analysisData || null);
//     const [loading, setLoading] = useState(!data);
//     const { setSummaryStats } = useContext(SummaryStatsContext);

//     const handlePrint = useReactToPrint({
//         content: () => componentRef.current,
//         documentTitle: `MarineInsight_Batch_${id}`,
//     });

//     useEffect(() => {
//         if (!data && id) {
//             setLoading(true);
//             axios.get(`http://127.0.0.1:8000/api/batch/${id}/`)
//                 .then(res => setData(res.data))
//                 .catch(err => console.error("API Error:", err))
//                 .finally(() => setLoading(false));
//         }
//     }, [id, data]);

//     const analytics = useMemo(() => {
//         if (!data?.results) return null;
//         const typeCounts = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
//         const areaByType = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
//         let totalParticles = 0, totalArea = 0;

//         data.results.forEach(img => {
//             (img.detection_details || []).forEach(det => {
//                 const type = (det.type || "").toLowerCase();
//                 const area = Number(det.area) || 0;
//                 if (typeCounts.hasOwnProperty(type)) {
//                     typeCounts[type]++;
//                     areaByType[type] += area;
//                     totalParticles++;
//                 }
//                 totalArea += area;
//             });
//         });

//         return {
//             imageCount: data.results.length,
//             totalParticles,
//             typeCounts,
//             areaByType,
//             totalArea: totalArea.toFixed(2),
//             mostCommon: totalParticles === 0 ? "N/A" : Object.keys(typeCounts).reduce((a, b) => typeCounts[b] > typeCounts[a] ? b : a),
//             research: data.results[0]?.scientific_report || "Scientific data not found."
//         };
//     }, [data]);

//     useEffect(() => { if (analytics) setSummaryStats(analytics); }, [analytics]);

//     if (loading) return <div style={{textAlign: "center", padding: 50}}>Loading Analysis...</div>;

//     return (
//         <div style={{ backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
//             <Header type="main" />
//             <style>{pageStyles}</style>

//             <div ref={componentRef}>
//                 <div className="results-dashboard">
//                     <header className="dashboard-header">
//                         <h1>Batch Analysis Report</h1>
//                         <p>Batch ID: {id}</p>
//                     </header>

//                     {analytics && (
//                         <>
//                             {/* Scientific Context */}
//                             <div className="research-summary-card">
//                                 <h3>🔬 Scientific Context & Toxicity Analysis</h3>
//                                 <p>{analytics.research}</p>
//                             </div>

//                             {/* Top Stats Cards */}
//                             <div className="stats-grid">
//                                 <StatCard title="Images Analyzed" value={analytics.imageCount} />
//                                 <StatCard title="Total Particles" value={analytics.totalParticles} />
//                                 <StatCard title="Dominant Type" value={analytics.mostCommon.toUpperCase()} />
//                             </div>

//                             {/* Analyzed Images Gallery */}
//                             <div className="results-card">
//                                 <h3 style={{marginBottom: '1rem'}}>📸 Analyzed Images</h3>
//                                 <div className="image-gallery-grid">
//                                     {data.results.map((img, i) => (
//                                         <div key={i} className="gallery-item">
//                                             <img src={img.annotated_image || img.processed_image_url} alt="analysis" />
//                                             <div style={{padding: '0.5rem', fontSize: '0.8rem', textAlign: 'center'}}>
//                                                 {img.image_name || `Frame ${i + 1}`}
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>

//                             {/* Tables side-by-side */}
//                             <div className="details-grid">
//                                 <SummaryTable title="Particle Count Breakdown" data={analytics.typeCounts} total={analytics.totalParticles} />
//                                 <SummaryTable title="Particle Area Breakdown" data={analytics.areaByType} total={analytics.totalArea} unit="px²" />
//                             </div>
//                         </>
//                     )}
//                 </div>
//             </div>

//             <div style={{display: 'flex', justifyContent: 'center', margin: '2rem 0', paddingBottom: '4rem'}}>
//                 <button 
//                     style={{background: '#3498db', color: 'white', padding: '1rem 2rem', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer', border: 'none'}} 
//                     onClick={handlePrint}
//                 >
//                     Download Full Report
//                 </button>
//             </div>
//         </div>
//     );
// };

// // --- Sub-components ---
// const StatCard = ({ title, value }) => (
//     <div className="stat-card">
//         <div style={{fontSize: "1rem", color: "#34495e", marginBottom: "0.5rem", fontWeight: 600}}>{title}</div>
//         <div className="stat-value">{value}</div>
//     </div>
// );

// const SummaryTable = ({ title, data, total, unit = "" }) => (
//     <div className="results-card">
//         <h3 style={{marginBottom: "1rem", borderBottom: "1px solid #eee", paddingBottom: "0.5rem"}}>{title}</h3>
//         <table className="summary-table">
//             <tbody>
//                 {Object.entries(data).map(([type, val]) => (
//                     <tr key={type}>
//                         <td>{type.toUpperCase()}</td>
//                         <td>{typeof val === 'number' ? val.toFixed(unit ? 2 : 0) : val} {unit}</td>
//                     </tr>
//                 ))}
//                 <tr style={{fontWeight: 'bold'}}>
//                     <td>TOTAL</td>
//                     <td>{total} {unit}</td>
//                 </tr>
//             </tbody>
//         </table>
//     </div>
// );

// export default ResultsPage;
// import React, { useState, useMemo, useEffect, useContext, useRef } from 'react';
// import { useParams, useLocation } from 'react-router-dom';
// import axios from 'axios';
// import { useReactToPrint } from 'react-to-print';
// import Header from '../components/Header';
// import { SummaryStatsContext } from "../context/SummaryStatsContext";

// // ---------- STYLES ----------
// const pageStyles = `
// .results-dashboard { padding: 2rem; max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 2rem; background: #f4f7f6; }
// .dashboard-header { text-align: center; border-bottom: 2px solid #3498db; padding-bottom: 1rem; }
// .dashboard-header h1 { color: #2c3e50; }

// .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
// .stat-card { background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.05); text-align: center; }
// .stat-value { font-size: 2.2rem; font-weight: 700; color: #2980b9; }

// .research-summary-card {
//     background: #fff;
//     border-left: 8px solid #0077be;
//     padding: 25px;
//     border-radius: 8px;
//     box-shadow: 0 4px 8px rgba(0,0,0,0.05);
// }
// .research-summary-card p { white-space: pre-wrap; line-height: 1.8; color: #34495e; font-size: 1rem; }

// .details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
// .results-card { background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.05); }

// .summary-table { width: 100%; border-collapse: collapse; }
// .summary-table td { padding: 0.8rem; border-bottom: 1px solid #f0f0f0; }
// .summary-table td:last-child { font-weight: 600; text-align: right; }

// .image-gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
// .gallery-item { border: 1px solid #eee; border-radius: 8px; overflow: hidden; background: #fff; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
// .gallery-item img { width: 100%; display: block; height: auto; }
// .gallery-label { padding: 0.8rem; font-size: 0.85rem; text-align: center; background: #f9f9f9; border-top: 1px solid #eee; color: #2c3e50; }

// @media print {
//     body { background: white !important; }
//     .actions-panel, header { display: none !important; }
//     .results-dashboard { padding: 0; width: 100%; }
//     .research-summary-card, .results-card, .gallery-item { 
//         page-break-inside: avoid; 
//         box-shadow: none; 
//         border: 1px solid #ddd; 
//         margin-bottom: 1rem;
//     }
// }
// `;

// const ResultsPage = () => {
//     const { id } = useParams();
//     const location = useLocation();
//     const componentRef = useRef(null);
//     const [data, setData] = useState(location.state?.analysisData || null);
//     const [loading, setLoading] = useState(!data);
//     const { setSummaryStats } = useContext(SummaryStatsContext);

//     const handlePrint = useReactToPrint({
//         content: () => componentRef.current,
//         documentTitle: `MarineInsight_Batch_${id}`,
//     });

//     useEffect(() => {
//         if (!data && id) {
//             setLoading(true);
//             axios.get(`http://127.0.0.1:8000/api/batch/${id}/`)
//                 .then(res => setData(res.data))
//                 .catch(err => console.error("API Error:", err))
//                 .finally(() => setLoading(false));
//         }
//     }, [id, data]);

//     const analytics = useMemo(() => {
//         if (!data?.results) return null;
//         const typeCounts = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
//         const areaByType = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
//         let totalParticles = 0, totalArea = 0;

//         data.results.forEach(img => {
//             (img.detection_details || []).forEach(det => {
//                 const type = (det.type || "").toLowerCase();
//                 const area = Number(det.area) || 0;
//                 if (typeCounts.hasOwnProperty(type)) {
//                     typeCounts[type]++;
//                     areaByType[type] += area;
//                     totalParticles++;
//                 }
//                 totalArea += area;
//             });
//         });

//         return {
//             imageCount: data.results.length,
//             totalParticles,
//             typeCounts,
//             areaByType,
//             totalArea: totalArea.toFixed(2),
//             mostCommon: totalParticles === 0 ? "N/A" : Object.keys(typeCounts).reduce((a, b) => typeCounts[b] > typeCounts[a] ? b : a),
//             research: data.results[0]?.scientific_report || "Scientific data not found."
//         };
//     }, [data]);

//     useEffect(() => { if (analytics) setSummaryStats(analytics); }, [analytics, setSummaryStats]);

//     if (loading) return <div style={{textAlign: "center", padding: 100, fontSize: '1.2rem', color: '#7f8c8d'}}>Generating Detailed Report...</div>;

//     return (
//         <div style={{ backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
//             <Header type="main" />
//             <style>{pageStyles}</style>

//             <div ref={componentRef}>
//                 <div className="results-dashboard">
//                     <header className="dashboard-header">
//                         <h1>Marine Microplastic Analysis Report</h1>
//                         <p style={{color: '#7f8c8d', marginTop: '0.5rem'}}>Batch ID: {id}</p>
//                     </header>

//                     {analytics && (
//                         <>
//                             {/* 1. Scientific Context */}
//                             <div className="research-summary-card">
//                                 <h3 style={{marginBottom: '1rem', color: '#2c3e50'}}>🔬 Scientific Context & Toxicity Analysis</h3>
//                                 <p>{analytics.research}</p>
//                             </div>

//                             {/* 2. Top Stats Cards */}
//                             <div className="stats-grid">
//                                 <StatCard title="Images Analyzed" value={analytics.imageCount} />
//                                 <StatCard title="Total Particles" value={analytics.totalParticles} />
//                                 <StatCard title="Dominant Type" value={analytics.mostCommon.toUpperCase()} />
//                             </div>

//                             {/* 3. Breakdown Tables (Side-by-Side) */}
//                             <div className="details-grid">
//                                 <SummaryTable title="Particle Count Breakdown" data={analytics.typeCounts} total={analytics.totalParticles} />
//                                 <SummaryTable title="Particle Area Breakdown" data={analytics.areaByType} total={analytics.totalArea} unit="px²" />
//                             </div>

//                             {/* 4. Analyzed Images Gallery (AT THE END) */}
//                             <div className="results-card">
//                                 <h3 style={{marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem'}}>📸 Analyzed Appendix Gallery</h3>
//                                 <div className="image-gallery-grid">
//                                     {data.results.map((img, i) => (
//                                         <div key={i} className="gallery-item">
//                                             <img src={img.annotated_image || img.processed_image_url} alt={`Analysis ${i}`} />
//                                             <div className="gallery-label">
//                                                 <strong>{img.image_name || `Sample Frame ${i + 1}`}</strong>
//                                                 <div style={{fontSize: '0.75rem', color: '#666', marginTop: '4px'}}>
//                                                     Detections: {img.detection_details?.length || 0} particles found
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         </>
//                     )}
//                 </div>
//             </div>

//             {/* Print Action Button (Hidden during print) */}
//             <div className="actions-panel" style={{display: 'flex', justifyContent: 'center', margin: '3rem 0', paddingBottom: '5rem'}}>
//                 <button 
//                     style={{
//                         background: '#3498db', 
//                         color: 'white', 
//                         padding: '1.2rem 2.5rem', 
//                         borderRadius: '8px', 
//                         fontWeight: 'bold', 
//                         cursor: 'pointer', 
//                         border: 'none',
//                         boxShadow: '0 4px 12px rgba(52, 152, 219, 0.3)',
//                         fontSize: '1rem'
//                     }} 
//                     onClick={handlePrint}
//                 >
//                     Download Full PDF Report
//                 </button>
//             </div>
//         </div>
//     );
// };

// // --- Helper Components ---
// const StatCard = ({ title, value }) => (
//     <div className="stat-card">
//         <div style={{fontSize: "0.9rem", color: "#34495e", marginBottom: "0.5rem", fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px'}}>{title}</div>
//         <div className="stat-value">{value}</div>
//     </div>
// );

// const SummaryTable = ({ title, data, total, unit = "" }) => (
//     <div className="results-card">
//         <h3 style={{marginBottom: "1rem", borderBottom: "1px solid #eee", paddingBottom: "0.5rem", color: '#2c3e50'}}>{title}</h3>
//         <table className="summary-table">
//             <tbody>
//                 {Object.entries(data).map(([type, val]) => (
//                     <tr key={type}>
//                         <td style={{color: '#34495e'}}>{type.toUpperCase()}</td>
//                         <td>{typeof val === 'number' ? val.toFixed(unit ? 2 : 0) : val} {unit}</td>
//                     </tr>
//                 ))}
//                 <tr style={{fontWeight: 'bold', backgroundColor: '#fafafa'}}>
//                     <td>TOTAL</td>
//                     <td>{total} {unit}</td>
//                 </tr>
//             </tbody>
//         </table>
//     </div>
// );

// export default ResultsPage;
import React, { useState, useMemo, useEffect, useContext, useRef } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import axios from 'axios';
import html2pdf from 'html2pdf.js';
import Header from '../components/Header';
import { SummaryStatsContext } from "../context/SummaryStatsContext";

// ---------- STYLES ----------
const pageStyles = `
.results-dashboard { padding: 2rem; max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 2rem; background: #f4f7f6; }
.dashboard-header { text-align: center; border-bottom: 2px solid #3498db; padding-bottom: 1rem; }
.dashboard-header h1 { color: #2c3e50; }

.stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.stat-card { background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.05); text-align: center; }
.stat-value { font-size: 2.2rem; font-weight: 700; color: #2980b9; }

.research-summary-card {
    background: #fff;
    border-left: 8px solid #0077be;
    padding: 25px;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.05);
}
.research-summary-card p { white-space: pre-wrap; line-height: 1.8; color: #34495e; font-size: 1rem; }

.details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
.results-card { background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.05); }

.summary-table { width: 100%; border-collapse: collapse; }
.summary-table td { padding: 0.8rem; border-bottom: 1px solid #f0f0f0; }
.summary-table td:last-child { font-weight: 600; text-align: right; }

/* GALLERY STYLES */
.image-gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; }
.gallery-item { 
    border: 1px solid #eee; 
    border-radius: 8px; 
    overflow: hidden; 
    background: #fff; 
    cursor: pointer; 
    transition: transform 0.2s ease;
}
.gallery-item:hover { transform: translateY(-5px); box-shadow: 0 6px 12px rgba(0,0,0,0.1); }
.gallery-item img { width: 100%; display: block; height: 200px; object-fit: cover; }
.gallery-label { padding: 0.8rem; font-size: 0.85rem; text-align: center; background: #f9f9f9; }

/* MODAL STYLES */
.modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.85);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
}
.modal-content { position: relative; max-width: 90vw; max-height: 90vh; }
.modal-content img { width: 100%; height: auto; border-radius: 8px; border: 3px solid white; }
.close-button {
    position: absolute;
    top: -40px;
    right: 0;
    background: none;
    border: none;
    color: white;
    font-size: 2.5rem;
    cursor: pointer;
}

@media print {
    .modal-overlay, .actions-panel, header { display: none !important; }
    .results-dashboard { padding: 0; width: 100%; }
    .gallery-item { page-break-inside: avoid; transform: none !important; }
}
`;

const ResultsPage = () => {
    const { id } = useParams();
    const location = useLocation();
    const componentRef = useRef(null);
    const [data, setData] = useState(location.state?.analysisData || null);
    const [loading, setLoading] = useState(!data);
    const [selectedImage, setSelectedImage] = useState(null); // STATE FOR MODAL
    const { setSummaryStats } = useContext(SummaryStatsContext);

const handleDownloadPDF = () => {
    if (!componentRef.current) return;

    const element = componentRef.current;

    const opt = {
        margin: 0.5,
        filename: `MarineInsight_Batch_${id}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
            scale: 2, // Higher = better quality
            useCORS: true, // Important for images
            logging: false
        },
        jsPDF: {
            unit: 'in',
            format: 'a4',
            orientation: 'portrait'
        },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    html2pdf().set(opt).from(element).save();
};


    useEffect(() => {
        if (!data && id) {
            setLoading(true);
            axios.get(`http://127.0.0.1:8000/api/batch/${id}/`)
                .then(res => setData(res.data))
                .catch(err => console.error("API Error:", err))
                .finally(() => setLoading(false));
        }
    }, [id, data]);

    // const analytics = useMemo(() => {
    //     if (!data?.results) return null;
    //     const typeCounts = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
    //     const areaByType = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
    //     let totalParticles = 0, totalArea = 0;

    //     data.results.forEach(img => {
    //         (img.detection_details || []).forEach(det => {
    //             const type = (det.type || "").toLowerCase();
    //             const area = Number(det.area) || 0;
    //             if (typeCounts.hasOwnProperty(type)) {
    //                 typeCounts[type]++;
    //                 areaByType[type] += area;
    //                 totalParticles++;
    //             }
    //             totalArea += area;
    //         });
    //     });

    //     return {
    //         imageCount: data.results.length,
    //         totalParticles,
    //         typeCounts,
    //         areaByType,
    //         totalArea: totalArea.toFixed(2),
    //         mostCommon: totalParticles === 0 ? "N/A" : Object.keys(typeCounts).reduce((a, b) => typeCounts[b] > typeCounts[a] ? b : a),
    //         research: data.results[0]?.scientific_report || "Scientific data not found."
    //     };
    // }, [data]);

    const analytics = useMemo(() => {
    if (!data?.results) return null;

    // --- CONFIGURATION ---
    const DPI = 96; // Adjust based on your microscope/camera specs
    const PIXEL_TO_MM2 = Math.pow(25.4 / DPI, 2); 
    // ---------------------

    const typeCounts = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
    const areaByType = { fiber: 0, fragment: 0, film: 0, pellet: 0 };
    let totalParticles = 0, totalAreaPx = 0;

    data.results.forEach(img => {
        (img.detection_details || []).forEach(det => {
            const type = (det.type || "").toLowerCase();
            const areaPx = Number(det.area) || 0;
            
            if (typeCounts.hasOwnProperty(type)) {
                typeCounts[type]++;
                // Convert pixel area to mm2 immediately
                areaByType[type] += (areaPx * PIXEL_TO_MM2);
                totalParticles++;
            }
            totalAreaPx += areaPx;
        });
    });

    return {
        imageCount: data.results.length,
        totalParticles,
        typeCounts,
        areaByType, // Now in mm2
        totalArea: (totalAreaPx * PIXEL_TO_MM2).toFixed(4), // Total in mm2
        mostCommon: totalParticles === 0 ? "N/A" : Object.keys(typeCounts).reduce((a, b) => typeCounts[b] > typeCounts[a] ? b : a),
        research: data.results[0]?.scientific_report || "Scientific data not found."
    };
}, [data]);

    useEffect(() => { if (analytics) setSummaryStats(analytics); }, [analytics, setSummaryStats]);

    if (loading) return <div style={{textAlign: "center", padding: 100}}>Generating Report...</div>;

    return (
        <div style={{ backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
            <Header type="main" />
            <style>{pageStyles}</style>

            {/* IMAGE MODAL COMPONENT */}
            <ImageModal 
                image={selectedImage} 
                onClose={() => setSelectedImage(null)} 
            />

            <div ref={componentRef}>
                <div className="results-dashboard">
                    <header className="dashboard-header">
                        <h1>Microplastic Analysis Batch Report</h1>
                        <p>ID: {id}</p>
                    </header>

                    {analytics && (
                        <>
                            <div className="research-summary-card">
                                <h3>🔬 Scientific Context</h3>
                                <p>{analytics.research}</p>
                            </div>

                            <div className="stats-grid">
                                <StatCard title="Total Images" value={analytics.imageCount} />
                                <StatCard title="Detections" value={analytics.totalParticles} />
                                <StatCard title="Dominant Type" value={analytics.mostCommon.toUpperCase()} />
                            </div>

                            <div className="details-grid">
                                <SummaryTable title="Count Breakdown" data={analytics.typeCounts} total={analytics.totalParticles} />
                                <SummaryTable title="Area Breakdown" data={analytics.areaByType} total={analytics.totalArea} unit="mm²" />
                            </div>

                            {/* IMAGE GALLERY SECTION */}
                            <div className="results-card">
                                <h3 style={{marginBottom: '1.5rem'}}>📸 Analyzed Images Gallery</h3>
                                <div className="image-gallery-grid">
                                    {data.results.map((img, i) => (
                                        <div 
                                            key={i} 
                                            className="gallery-item" 
                                            onClick={() => setSelectedImage(img)}
                                        >
                                            <img src={img.annotated_image || img.processed_image_url} alt="analysis" />
                                            <div className="gallery-label">
                                                <strong>{img.image_name || `Frame ${i + 1}`}</strong>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div style={{display: 'flex', justifyContent: 'center', margin: '3rem 0'}}>
               <button 
    style={{
        background: '#3498db',
        color: 'white',
        padding: '1rem 2rem',
        borderRadius: '8px',
        cursor: 'pointer',
        border: 'none',
        fontWeight: 'bold'
    }} 
    onClick={handleDownloadPDF}
>
    Download PDF Report
</button>
            </div>
        </div>
    );
};

// --- SUB-COMPONENTS ---

const ImageModal = ({ image, onClose }) => {
    if (!image) return null;
    const src = image.annotated_image || image.processed_image_url;
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>&times;</button>
                <img src={src} alt="Analyzed Result" />
                <div style={{color: 'white', textAlign: 'center', marginTop: '10px'}}>
                    {image.image_name || "Analyzed Frame"}
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value }) => (
    <div className="stat-card">
        <div style={{fontSize: "0.9rem", color: "#7f8c8d", fontWeight: 600}}>{title}</div>
        <div className="stat-value">{value}</div>
    </div>
);

const SummaryTable = ({ title, data, total, unit = "" }) => (
    <div className="results-card">
        <h3 style={{marginBottom: "1rem", borderBottom: "1px solid #eee"}}>{title}</h3>
        <table className="summary-table">
            <tbody>
                {Object.entries(data).map(([type, val]) => (
                    <tr key={type}>
                        <td>{type.toUpperCase()}</td>
                        <td>{typeof val === 'number' ? val.toFixed(unit ? 2 : 0) : val} {unit}</td>
                    </tr>
                ))}
                <tr style={{fontWeight: 'bold'}}>
                    <td>TOTAL</td>
                    <td>{total} {unit}</td>
                </tr>
            </tbody>
        </table>
    </div>
);

export default ResultsPage;