const ListaPage = () => {
    return (
      <div className="container">
        <h1 className="oldal-cim">Diákok listája</h1>
        <p className="oldal-alcim">
          Minta adatok (később backendről jön)
        </p>
  
        <div className="table-sajat">
          <table className="table table-bordered table-striped table-hover">
            <thead>
              <tr>
                <th>Azon</th>
                <th>Név</th>
                <th>Születési év</th>
                <th>Osztály</th>
                <th>Település</th>
                <th>Kép</th>
                <th>Művelet</th>
              </tr>
            </thead>
  
            <tbody>
              <tr>
                <td>1</td>
                <td>Kovács Anna</td>
                <td>2007</td>
                <td>10A</td>
                <td>Budapest</td>
                <td>kepek/1.jpg</td>
                <td>
                  <button className="btn btn-outline-danger btn-sm">
                    Törlés
                  </button>
                </td>
              </tr>
  
              <tr>
                <td>2</td>
                <td>Nagy Péter</td>
                <td>2006</td>
                <td>11B</td>
                <td>Debrecen</td>
                <td className="text-muted fst-italic">Nincs kép</td>
                <td>
                  <button className="btn btn-outline-danger btn-sm">
                    Törlés
                  </button>
                </td>
              </tr>
  
              <tr>
                <td>3</td>
                <td>Tóth Eszter</td>
                <td>2008</td>
                <td>9A</td>
                <td>Pécs</td>
                <td>kepek/3.jpg</td>
                <td>
                  <button className="btn btn-outline-danger btn-sm">
                    Törlés
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
  
        <div className="megjegyzes-doboz">
          <strong>Megjegyzés:</strong> Demo gomb (nem töröl ténylegesen).
        </div>
      </div>
    )
  }
  
  export default ListaPage