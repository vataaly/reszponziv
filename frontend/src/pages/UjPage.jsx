const UjPage = () => {
    return (
      <div className="container">
        <h1 className="oldal-cim">Új diák felvétele</h1>
  
        <form className="urlap-keret mx-auto">
  
          <div className="mb-3">
            <label className="form-label">Név</label>
            <input type="text" className="form-control" />
          </div>
  
          <div className="row mb-3">
            <div className="col-12 col-sm-6">
              <label className="form-label">Születési év</label>
              <input type="number" className="form-control" />
            </div>
  
            <div className="col-12 col-sm-6 mt-3 mt-sm-0">
              <label className="form-label">Osztály</label>
              <select className="form-select">
                <option>9A</option>
                <option>10A</option>
                <option>11A</option>
              </select>
            </div>
          </div>
  
          <div className="mb-3">
            <label className="form-label">Település</label>
            <select className="form-select">
              <option>Budapest</option>
              <option>Debrecen</option>
              <option>Pécs</option>
            </select>
          </div>
  
          <div className="mb-3">
            <label className="form-label">Kép link</label>
            <input type="text" className="form-control" />
          </div>
  
          <div className="d-grid mb-3">
            <button type="button" className="btn btn-primary">
              Mentés
            </button>
          </div>
  
        </form>
      </div>
    )
  }
  
  export default UjPage