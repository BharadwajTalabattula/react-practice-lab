import { HeroDetails } from "../utils/HeroDetails";

export function HeroList({selectList}) {
  let details = HeroDetails();

  function handleCard(val){
    selectList(val);
  }


  return (
    <>
      <table className="table text-center rounded-3 overflow-hidden border" >
        <thead >
          <tr class="table-warning">
            <th>ID</th>
            <th>Name</th>
            <th>Place</th>
            <th>Age</th>
            <th>movies</th>
          </tr>
        </thead>
        <tbody>
          {details.map((item) => {

            let {id, name, place, age,  movies} = item;
            return (
              
                <tr key = {id}  onClick={()=>handleCard(item)}>
                  <th>{id}</th>
                  <th>{name}</th>
                  <th>{place}</th>
                  <th>{age}</th>
                  <th>{movies}</th>
                </tr>
              
            );
          })}
        </tbody>
      </table>
    </>
  );
}
