import React from 'react';

export default function Loader() {
  return (
    <div className="loader-bg" style={{position:'fixed',top:0,left:0,width:'100vw',height:'100vh',background:'#1a237e',display:'flex',alignItems:'center',justifyContent:'center',zIndex:9999}}>
      <div className="loader-spin" style={{width:60,height:60,border:'6px solid #fff',borderTop:'6px solid #ff9800',borderRadius:'50%',animation:'spin 1s linear infinite'}}></div>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
