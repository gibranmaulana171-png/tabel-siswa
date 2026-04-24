function TabelItem({
    nama,
    nilai_pekanan,
    nilai_bulanan,
    nilai_akhir,
    kehadiran,
}) {
    const statusKelulusan = 
    nilai_akhir >= 75 && kehadiran >= 80 ? "lulus" : "gagal";


    return(
        <div>
            <table border="1">
                <thead>
                    <tr>
                        <th>Nama Siswa</th>
                        <th>Nilai Pekanan</th>
                        <th>Nilai Bulanan</th>
                        <th>Nilai Akhir</th>
                        <th>Kehadiran</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{nama}</td>
                        <td>{nilai_pekanan}</td>
                        <td>{nilai_bulanan}</td>
                        <td>{nilai_akhir}</td>
                        <td>{kehadiran}</td>
                        <td>{statusKelulusan}</td>
                    </tr>
                </tbody>
                </table>
        </div>
    );
}

export default TabelItem;