import { ShimmerText } from "react-shimmer-effects";

export function Shimmer() {
  return (
    <div className="container mt-5">
        <table className="table table-bordered w-100">
   

   <tbody>
     {Array(20).fill(null).map((_, i) => (
       <tr key={i}>
         <td><ShimmerText line={1} /></td>
        
       </tr>
     ))}
   </tbody>
 </table>
    </div>
  );
}
