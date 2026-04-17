const ModositasPage = () => {
    return (
      <div className="container">
        <h1 className="oldal-cim">Osztály módosítása</h1>
  
        <form className="urlap-keret mx-auto">
  
          <div className="mb-3">
            <label className="form-label">Diák kiválasztása</label>
            <select className="form-select">
              <option>Kovács Anna</option>
              <option>Nagy Péter</option>
              <option>Tóth Eszter</option>
            </select>
          </div>
  
          <div className="mb-3">
            <label className="form-label">Új osztály</label>
            <select className="form-select">
              <option>9A</option>
              <option>10A</option>
              <option>11A</option>
            </select>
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
  
  export default ModositasPage