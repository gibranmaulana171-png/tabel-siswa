
import './App.css'
import TabelList from './TabelList';


function App() {
    const dataSiswa = [
      {nama:"ahmad", nilai_pekanan: 80, nilai_bulanan: 85, nilai_akhir: 82, kehadiran: 90},
      {nama:"kemed", nilai_pekanan: 77, nilai_bulanan: 80, nilai_akhir: 90, kehadiran: 90},
      {nama:"sungep", nilai_pekanan: 85, nilai_bulanan: 99, nilai_akhir: 73, kehadiran: 50},
      {nama:"Bayu", nilai_pekanan: 100, nilai_bulanan: 100, nilai_akhir: 90, kehadiran: 50},
    ]

  return (
    <>
      <div style={{padding:"20px"}}>
        <h1>🙌 anak ihiiirr</h1>

        <table>
          <thead></thead>
          <tbody>
            <TabelList data={dataSiswa}/>
          </tbody>
        </table>
      </div>
    </>
  )
}

export default App
