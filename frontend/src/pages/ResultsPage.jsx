// import React, { useState, useMemo ,useEffect} from 'react';
// import Header from '../components/Header';
// import { useParams, useLocation } from 'react-router-dom';
// import axios from 'axios'; // ✅ add this

// // ...other imports...
// // --- MOCK COMPONENTS & ASSETS (for a self-contained, runnable file) ---
// // In a real app, these would be imported from separate files.
// const Layout = ({ children }) => <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f4f7f6' }}>{children}</div>;
// const Link = ({ to, children, ...props }) => <a href={to} {...props}>{children}</a>;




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

// .details-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; }
// .results-card { background-color: #ffffff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05); }
// .card-title { margin-top: 0; margin-bottom: 1rem; border-bottom: 1px solid #eee; padding-bottom: 0.5rem; }

// .summary-table { width: 100%; border-collapse: collapse; }
// .summary-table td, .summary-table th { padding: 0.75rem; text-align: left; border-bottom: 1px solid #f0f0f0; }
// .summary-table td:last-child { font-weight: 600; text-align: right; }
// .table-total-row th, .table-total-row td { font-weight: bold; color: #2c3e50; border-top: 2px solid #e0e0e0; }

// .area-list .area-item { display: flex; justify-content: space-between; padding: 0.75rem; border-bottom: 1px solid #f0f0f0; }
// .area-list .area-item:last-child { border-bottom: none; }
// .area-label { color: #34495e; }
// .area-value { font-weight: 600; }

// /* === UPDATED GALLERY STYLES FOR LARGER IMAGES === */
// .image-gallery-container {
//     display: grid;
//     grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); /* Increased min size */
//     gap: 1rem;
//     max-height: 500px;
//     overflow-y: auto;
//     padding: 1rem;
//     border: 1px solid #eee;
//     border-radius: 4px;
// }

// .gallery-item { text-align: center; cursor: pointer; transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out; border-radius: 4px; }
// .gallery-item:hover { transform: scale(1.05); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
// .gallery-item img { width: 100%; height: auto; display: block; border-radius: 4px; }
// .image-caption { font-size: 0.8rem; margin-top: 5px; color: #555; word-break: break-all; padding: 0 5px; }

// /* === MODAL STYLES === */
// .modal-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background-color: rgba(0, 0, 0, 0.8); display: flex; justify-content: center; align-items: center; z-index: 1000; backdrop-filter: blur(5px); }
// .modal-content { position: relative; padding: 20px; background: white; border-radius: 8px; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2); max-width: 90vw; max-height: 90vh; }
// .modal-content img { max-width: 100%; max-height: calc(90vh - 80px); display: block; }
// .close-button { position: absolute; top: 5px; right: 10px; background: none; border: none; font-size: 2.5rem; color: #333; cursor: pointer; line-height: 1; }
// .modal-caption { text-align: center; margin-top: 10px; font-size: 1rem; color: #555; }

// /* === ACTION BUTTONS === */
// .actions-panel { display: flex; justify-content: center; gap: 1rem; padding-top: 1rem; border-top: 1px solid #e0e0e0; }
// .btn { padding: 0.75rem 1.5rem; border: none; border-radius: 5px; font-size: 1rem; cursor: pointer; text-decoration: none; display: inline-block; font-weight: 600; }
// .btn-primary { background-color: #3498db; color: white; }
// .btn-secondary { background-color: #bdc3c7; color: #2c3e50; }
// `;

// // --- LOGIC HOOK ---


// // --- CHILD COMPONENTS ---

// // const ImageModal = ({ image, onClose }) => {
// //     if (!image) return null;
// //     return (
// //         <div className="modal-overlay" onClick={onClose}>
// //             <div className="modal-content" onClick={(e) => e.stopPropagation()}>
// //                 <img src={image.annotated_image} alt={`Enlarged view of ${image.imageName}`} />
// //                 <button className="close-button" onClick={onClose}>&times;</button>
// //                 <p className="modal-caption">{image.filename}</p>
// //             </div>
// //         </div>
// //     );
// // };
// const ImageModal = ({ image, onClose }) => {
//     if (!image) return null;

//     // This reaches into the data returned by the backend (which contains the RAG text)
//     const firstDetection = image.detection_details?.[0] || {};

//     return (
//         <div className="modal-overlay" onClick={onClose}>
//             <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//                 <button className="close-button" onClick={onClose}>&times;</button>

//                 <img src={image.annotated_image || image.annotated_image_base64} alt="Analyzed" />

//                 {/* --- RAG RESEARCH DISPLAY SECTION --- */}
//                 <div style={{ 
//                     marginTop: '20px', 
//                     padding: '15px', 
//                     background: '#f0f7ff', 
//                     borderRadius: '8px', 
//                     borderLeft: '5px solid #0077be' 
//                 }}>
//                     <h4 style={{ margin: '0 0 10px 0', color: '#005a8d' }}>🔬 Scientific Research Context</h4>
//                     <p style={{ fontSize: '0.95rem', color: '#333', fontStyle: 'italic', lineHeight: '1.5' }}>
//                         "{firstDetection.risk || "No specific research data available for this particle."}"
//                     </p>
//                     <p style={{ fontSize: '0.8rem', marginTop: '10px', color: '#666' }}>
//                         <b>Ecological Impact:</b> {firstDetection.trophic}
//                     </p>
//                 </div>

//                 <p className="modal-caption">{image.filename}</p>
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
//                 <tr className="table-total-row">
//                     <th>Total Detected</th>
//                     <td>{total}</td>
//                 </tr>
//             </tbody>
//         </table>
//     </div>
// );

// const AverageAreaList = ({ areas }) => (
//     <div className="results-card">
//         <h3 className="card-title">Average Area by Class</h3>
//         <div className="area-list">
//             {Object.entries(areas).map(([type, area]) => (
//                 area > 0 && (
//                     <div className="area-item" key={type}>
//                         <span className="area-label">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
//                         <span className="area-value">~{area.toFixed(0)} px²</span>
//                     </div>
//                 )
//             ))}
//         </div>
//     </div>
// );


// // const ImageGallery = ({ images, onImageSelect }) => (
// //     <div className="results-card">
// //         <h3 className="card-title">Analyzed Images</h3>
// //         <div className="image-gallery-container">
// //             {images.map((image, index) => (
// //                 <div
// //                     key={image.db_id || index}
// //                     className="gallery-item"
// //                     onClick={() => onImageSelect(image)}
// //                 >
// //                     <img
// //                         src={image.annotated_image}   // ✅ backend field
// //                         alt={`Analyzed sample: ${image.filename}`} // ✅
// //                     />
// //                     <p className="image-caption">
// //                         {image.filename}  {/* ✅ */}
// //                     </p>
// //                 </div>
// //             ))}
// //         </div>
// //     </div>
// // );
// const ImageGallery = ({ images, onImageSelect }) => (
//   <div className="results-card">
//     <h3 className="card-title">Analyzed Images</h3>
//     <div className="image-gallery-container">
//       {images.map((image, index) => {
//         // normalize: use whichever exists
//         const imgSrc = image.annotated_image || image.annotated_image_base64;
//         return (
//           <div
//             key={image.db_id || index}
//             className="gallery-item"
//             onClick={() => onImageSelect(image)}
//           >
//             <img
//               src={imgSrc}
//               alt={`Analyzed sample: ${image.filename}`}
//             />
//             <p className="image-caption">{image.filename}</p>
//           </div>
//         );
//       })}
//     </div>
//   </div>
// );



// // --- MAIN PAGE COMPONENT ---
// const ResultsPage = () => {
//     const { id } = useParams(); // id = batch_id
//   const location = useLocation();
//   const [data, setData] = useState(location.state?.analysisData || null);
//   const [loading, setLoading] = useState(!data);
//   const [selectedImage, setSelectedImage] = useState(null); // ✅ add this

//   useEffect(() => {
//     if (!data) {
//         setLoading(true);

//         // Fetch full batch results from backend
//         axios.get(`http://127.0.0.1:8000/api/batch/${id}/`)
//             .then(res => {
//                 console.log("Batch data fetched:", res.data); 
//                 setData(res.data); // full results with detections
//             })
//             .catch(err => {
//                 console.error("Failed to fetch batch:", err);
//                 alert("Failed to load batch results");
//             })
//             .finally(() => setLoading(false));
//     }
// }, [id, data]);



//     const summaryStats = useMemo(() => {
//         if (!data || !data.results) return null;

//         const typeCounts = {
//             fiber: 0,
//             pellet: 0,
//             fragment: 0,
//             film: 0
//         };

//         const areaSums = {
//             fiber: 0,
//             pellet: 0,
//             fragment: 0,
//             film: 0
//         };

//         let totalParticles = 0;

//         // data.results.forEach(res => {
//         //     res.detections.forEach(d => {
//         //         if (typeCounts.hasOwnProperty(d.type)) {
//         //             typeCounts[d.type]++;
//         //             areaSums[d.type] += d.area || 0;
//         //             totalParticles++;
//         //         }
//         //     });
//         // });
// // data.results.forEach(res => {
// //     (res.detections || []).forEach(d => {  // ✅ safe version
// //         if (typeCounts.hasOwnProperty(d.type)) {
// //             typeCounts[d.type]++;
// //             areaSums[d.type] += d.area || 0;
// //             totalParticles++;
// //         }
// //     });
// // });
// data.results.forEach(res => {
//   (res.detection_details || []).forEach(d => {  // ✅ use detection_details
//     if (typeCounts.hasOwnProperty(d.type)) {
//       typeCounts[d.type]++;
//       areaSums[d.type] += d.area || 0;
//       totalParticles++;
//     }
//   });
// });

//         const averageAreas = {};
//         Object.keys(typeCounts).forEach(type => {
//             averageAreas[type] =
//                 typeCounts[type] > 0
//                     ? areaSums[type] / typeCounts[type]
//                     : 0;
//         });

//         const mostCommon =
//             totalParticles > 0
//                 ? Object.keys(typeCounts).reduce((a, b) =>
//                     typeCounts[a] > typeCounts[b] ? a : b
//                 )
//                 : 'N/A';

//         return {
//             imageCount: data.results.length,
//             totalParticles,
//             typeCounts,
//             averageAreas,
//             mostCommon
//         };
//     }, [data]);


//     return (
//         <Layout>
//             <Header type="main" /> {/* <-- Add this line */}
//             <style>{pageStyles}</style>
//             <div className="results-dashboard">
//                 <header className="dashboard-header">
//                     <h1>Batch Analysis Report</h1>
//                     {summaryStats && (
//                         <p>
//                             Aggregated results from the analysis of {summaryStats.imageCount} images.
//                         </p>
//                     )}

//                 </header>

//                 {summaryStats && (
//                     <>
//                         <div className="stats-grid">
//                             <StatCard title="Images Analyzed" value={summaryStats.imageCount} />
//                             <StatCard title="Total Particles Detected" value={summaryStats.totalParticles} />
//                             <StatCard title="Most Common Type" value={summaryStats.mostCommon} />
//                         </div>

//                         <div className="details-grid">
//                             <SummaryTable counts={summaryStats.typeCounts} total={summaryStats.totalParticles} />
//                             <AverageAreaList areas={summaryStats.averageAreas} />
//                         </div>
//                     </>
//                 )}

//                 {data && data.results && (
//                     <ImageGallery images={data.results} onImageSelect={setSelectedImage} />
//                 )}
//                 <div className="actions-panel">
//                     <button className="btn btn-secondary">Download Raw Data</button>
//                     <Link to="/report" className="btn btn-primary">Generate Full Report</Link>
//                 </div>
//             </div>

//             <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
//         </Layout>
//     );
// };

// export default ResultsPage;
import React, { useState, useMemo, useEffect, useContext } from 'react';
import Header from '../components/Header';
import { useParams, useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import { SummaryStatsContext } from "../context/SummaryStatsContext";
// --- MOCK COMPONENTS ---
const Layout = ({ children }) => <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>{children}</div>;

const pageStyles = `
.results-dashboard {
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 2rem;
}
.dashboard-header { text-align: center; border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; }
.dashboard-header h1 { margin-bottom: 0.5rem; color: #2c3e50; }
.dashboard-header p { font-size: 1.1rem; color: #7f8c8d; }

.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; }
.stat-card { background-color: #ffffff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05); text-align: center; }
.stat-title { font-size: 1rem; color: #34495e; margin-bottom: 0.75rem; font-weight: 600; }
.stat-value { font-size: 2.5rem; font-weight: 700; color: #2980b9; white-space: nowrap; }
.stat-unit { font-size: 1rem; color: #7f8c8d; margin-left: 0.25rem; }

/* Ecological Highlight Card */
.research-summary-card {
    background: #fff;
    border-left: 8px solid #0077be;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
}

.details-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; }
.results-card { background-color: #ffffff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05); }
.card-title { margin-top: 0; margin-bottom: 1rem; border-bottom: 1px solid #eee; padding-bottom: 0.5rem; }

.summary-table { width: 100%; border-collapse: collapse; }
.summary-table td, .summary-table th { padding: 0.75rem; text-align: left; border-bottom: 1px solid #f0f0f0; }
.summary-table td:last-child { font-weight: 600; text-align: right; }

.image-gallery-container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1rem;
    max-height: 500px;
    overflow-y: auto;
    padding: 1rem;
    border: 1px solid #eee;
    border-radius: 4px;
}
.gallery-item { text-align: center; cursor: pointer; transition: transform 0.2s; border-radius: 4px; }
.gallery-item:hover { transform: scale(1.05); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
.gallery-item img { width: 100%; height: auto; display: block; border-radius: 4px; }

.modal-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background-color: rgba(0, 0, 0, 0.8); display: flex; justify-content: center; align-items: center; z-index: 1000; backdrop-filter: blur(5px); }
.modal-content { position: relative; padding: 20px; background: white; border-radius: 8px; max-width: 90vw; max-height: 95vh; overflow-y: auto; }
.modal-content img { max-width: 100%; max-height: 50vh; display: block; margin: 0 auto; border-radius: 4px; }
.close-button { position: absolute; top: 5px; right: 10px; background: none; border: none; font-size: 2.5rem; cursor: pointer; }

.actions-panel { display: flex; justify-content: center; gap: 1rem; padding-top: 1rem; }
.btn { padding: 0.75rem 1.5rem; border: none; border-radius: 5px; font-size: 1rem; cursor: pointer; text-decoration: none; font-weight: 600; }
.btn-primary { background-color: #3498db; color: white; }
.btn-secondary { background-color: #bdc3c7; color: #2c3e50; }
`;

// --- CHILD COMPONENTS ---

const ImageModal = ({ image, onClose }) => {
    if (!image) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>&times;</button>
                <img src={image.annotated_image || image.annotated_image_base64} alt="Analyzed" />

                <h3 style={{ marginTop: '20px', color: '#2c3e50' }}>Analysis Details: {image.filename}</h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px', marginTop: '15px' }}>
                    {(image.detection_details || []).map((det, i) => (
                        <div key={i} style={{ padding: '15px', background: '#f0f7ff', borderRadius: '8px', borderLeft: '5px solid #0077be' }}>
                            <h4 style={{ margin: '0 0 5px 0', color: '#005a8d' }}>Particle: {det.type}</h4>
                            <p style={{ fontSize: '0.9rem', color: '#333', fontStyle: 'italic' }}>"{det.risk}"</p>
                            <div style={{ marginTop: '10px', fontSize: '0.8rem', borderTop: '1px solid #d0e4f5', paddingTop: '5px' }}>
                                <strong>Trophic Impact:</strong> {det.trophic}<br />
                                <strong>Chemical Vector:</strong> {det.chem}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, unit = '' }) => (
    <div className="stat-card">
        <h3 className="stat-title">{title}</h3>
        <p className="stat-value">{value} <span className="stat-unit">{unit}</span></p>
    </div>
);

const SummaryTable = ({ counts, total }) => (
    <div className="results-card">
        <h3 className="card-title">Particle Count Breakdown</h3>
        <table className="summary-table">
            <tbody>
                {Object.entries(counts).map(([type, count]) => (
                    <tr key={type}>
                        <td>{type.charAt(0).toUpperCase() + type.slice(1)}</td>
                        <td>{count}</td>
                    </tr>
                ))}
                <tr style={{ fontWeight: 'bold', borderTop: '2px solid #eee' }}>
                    <td>Total Detected</td>
                    <td>{total}</td>
                </tr>
            </tbody>
        </table>
    </div>
);

const AverageAreaList = ({ areas }) => (
    <div className="results-card">
        <h3 className="card-title">Average Area by Class</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {Object.entries(areas).map(([type, area]) => (
                area > 0 && (
                    <div key={type} style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                        <span style={{ fontWeight: 600 }}>~{area.toFixed(0)} px²</span>
                    </div>
                )
            ))}
        </div>
    </div>
);

const ImageGallery = ({ images, onImageSelect }) => (
    <div className="results-card">
        <h3 className="card-title">Analyzed Images</h3>
        <div className="image-gallery-container">
            {images.map((image, index) => (
                <div key={image.db_id || index} className="gallery-item" onClick={() => onImageSelect(image)}>
                    <img src={image.annotated_image || image.annotated_image_base64} alt={image.filename} />
                    <p style={{ fontSize: '0.8rem', marginTop: '5px' }}>{image.filename}</p>
                </div>
            ))}
        </div>
    </div>
);

// --- MAIN PAGE COMPONENT ---
const ResultsPage = () => {
    const { id } = useParams();
    const location = useLocation();
    const [data, setData] = useState(location.state?.analysisData || null);
    const [loading, setLoading] = useState(!data);
    const { setSummaryStats } = useContext(SummaryStatsContext);
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        if (!data) {
            setLoading(true);
            axios.get(`http://127.0.0.1:8000/api/batch/${id}/`)
                .then(res => {
                    console.log("API Response:", res.data);
                    setData(res.data);
                })
                .catch(err => console.error("API error:", err))
                .finally(() => setLoading(false));
        }
    }, [id, data]);

    // const summaryStats = useMemo(() => {
    //     if (!data || !data.results) return null;

    //     const typeCounts = { fiber: 0, pellet: 0, fragment: 0, film: 0 };
    //     const areaSums = { fiber: 0, pellet: 0, fragment: 0, film: 0 };
    //     let totalParticles = 0;
    //     let globalResearchContext = "";

    //     data.results.forEach(res => {
    //         (res.detection_details || []).forEach(d => {
    //             const t = d.type.toLowerCase();
    //             if (typeCounts.hasOwnProperty(t)) {
    //                 typeCounts[t]++;
    //                 areaSums[t] += d.area || 0;
    //                 totalParticles++;
    //                 // Capture the first substantial research text found in the batch
    //                 if (!globalResearchContext && d.risk.length > 50) globalResearchContext = d.risk;
    //             }
    //         });
    //     });

    //     const averageAreas = {};
    //     Object.keys(typeCounts).forEach(type => {
    //         averageAreas[type] = typeCounts[type] > 0 ? areaSums[type] / typeCounts[type] : 0;
    //     });

    //     return {
    //         imageCount: data.results.length,
    //         totalParticles,
    //         typeCounts,
    //         averageAreas,
    //         mostCommon: totalParticles > 0 ? Object.keys(typeCounts).reduce((a, b) => typeCounts[a] > typeCounts[b] ? a : b) : 'N/A',
    //         batchResearch: globalResearchContext || "No specific scientific context retrieved."
    //     };
    // }, [data]);
    const summaryStats = useMemo(() => {
        if (!data || !data.results) return null;

        // Use lowercase keys as the standard
        const typeCounts = { fiber: 0, pellet: 0, fragment: 0, film: 0 };
        const areaSums = { fiber: 0, pellet: 0, fragment: 0, film: 0 };
        let totalParticles = 0;
        let globalResearchContext = "";

        data.results.forEach(res => {
            (res.detection_details || []).forEach(d => {

                const t = d.type.trim().toLowerCase();

                if (typeCounts.hasOwnProperty(t)) {
                    typeCounts[t]++;
                    areaSums[t] += d.area || 0;
                    totalParticles++;

                    // Capture first substantial research text
                    if (!globalResearchContext && d.risk && d.risk.length > 50) {
                        globalResearchContext = d.risk;
                    }
                } else {
                    // DEBUG: Log if the AI is sending labels that aren't in your list
                    console.warn(`Unrecognized particle type: "${t}"`);
                }
            });
        });


        const averageAreas = {};
        Object.keys(typeCounts).forEach(type => {
            averageAreas[type] = typeCounts[type] > 0 ? areaSums[type] / typeCounts[type] : 0;
        });

        // 2. TIE-BREAKER FIX: Ensure it doesn't default to 'film' if all counts are zero
        const getMostCommon = () => {
            if (totalParticles === 0) return 'N/A';

            return Object.keys(typeCounts).reduce((a, b) => {
                // Only update 'a' if 'b' is strictly greater
                return typeCounts[b] > typeCounts[a] ? b : a;
            });
        };

        return {
            imageCount: data.results.length,
            totalParticles,
            typeCounts,
            averageAreas,
            mostCommon: getMostCommon(),
            batchResearch: globalResearchContext || "No specific scientific context retrieved."
        };
    }, [data]);
    useEffect(() => {
        if (summaryStats) {
            setSummaryStats(summaryStats);
        }
    }, [summaryStats, setSummaryStats]);

    if (loading) return <Layout><div style={{ padding: '50px', textAlign: 'center' }}>Loading Analysis...</div></Layout>;

    const handleExportCSV = () => {
        if (!data || !data.results) {
            alert("No data available to export.");
            return;
        }

        // 1. Define CSV Headers
        const headers = ["Particle_ID", "Image_Source", "Classification", "Area_px2", "Risk_Level", "Trophic_Impact"];

        // 2. Map detection details from all images into a flat array
        const rows = [];
        data.results.forEach((img) => {
            (img.detection_details || []).forEach((det, index) => {
                rows.push([
                    `${img.db_id || 'IMG'}-${index + 1}`, // Unique ID
                    `"${img.filename}"`,                  // File source
                    `"${det.type}"`,                      // Particle type
                    det.area ? det.area.toFixed(2) : 0,   // Size
                    `"${det.risk?.replace(/"/g, '""')}"`, // Escape quotes in text
                    `"${det.trophic}"`                    // Ecological impact
                ]);
            });
        });

        
        const csvContent = [
            headers.join(","),
            ...rows.map(r => r.join(","))
        ].join("\n");

        
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `Microplastic_Batch_Analysis_${id}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <Layout>
            <Header type="main" />
            <style>{pageStyles}</style>
            <div className="results-dashboard">
                <header className="dashboard-header">
                    <h1>Batch Analysis Report</h1>
                    <p>Batch ID: {id}</p>
                </header>

                {summaryStats && (
                    <>
                        {/* --- ECOLOGICAL INTERFERENCE (PDF RESEARCH) SECTION --- */}
                        <div className="research-summary-card">
                            <h3 style={{ margin: '0 0 10px 0', color: '#005a8d' }}>🔬 RAG Scientific Context (from Research PDFs)</h3>
                            <p style={{ fontSize: '1.05rem', lineHeight: '1.6', color: '#34495e', fontStyle: 'italic' }}>
                                "{summaryStats.batchResearch}"
                            </p>
                            <div style={{ marginTop: '10px', display: 'flex', gap: '15px' }}>
                                <span style={{ background: '#e74c3c', color: 'white', padding: '4px 10px', borderRadius: '4px', fontSize: '0.8rem' }}>
                                    OVERALL RISK: {data.overall_risk || 'HIGH'}
                                </span>
                            </div>
                        </div>

                        <div className="stats-grid">
                            <StatCard title="Images Analyzed" value={summaryStats.imageCount} />
                            <StatCard title="Total Particles" value={summaryStats.totalParticles} />
                            <StatCard title="Most Common" value={summaryStats.mostCommon.toUpperCase()} />
                        </div>

                        <div className="details-grid">
                            <SummaryTable counts={summaryStats.typeCounts} total={summaryStats.totalParticles} />
                            <AverageAreaList areas={summaryStats.averageAreas} />
                        </div>
                    </>
                )}

                {data?.results && <ImageGallery images={data.results} onImageSelect={setSelectedImage} />}
                {/* 
                <div className="actions-panel">
                    <button className="btn btn-secondary" onClick={() => window.print()}>Print Report</button>
                    <Link to="/report" className="btn btn-primary">Download CSV Data</Link>
                </div> */}
               <div className="actions-panel">
    {/* This button triggers the browser's print-to-PDF dialog */}
    <button className="btn btn-secondary" onClick={() => window.print()}>
        Print Report
    </button>

    {/* CHANGE: Use a button with onClick instead of a Link */}
    <button className="btn btn-primary" onClick={handleExportCSV}>
        Download CSV Data
    </button>
</div>
            </div>

            <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
        </Layout>
    );
};

export default ResultsPage;