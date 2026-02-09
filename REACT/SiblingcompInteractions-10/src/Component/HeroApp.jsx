import { useState } from "react";
import { HeroCard } from "./HeroCard";
import { HeroList } from "./HeroList";



export function HeroApp(){

   let [hCard, setHCard] =  useState({});

   function selectList(val){
    setHCard(val);

   }



    return(
        <>
        <div className="container m-auto mt-4">
            <div className="row">
            <h1>Hero's App</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur officiis ab distinctio esse ex? Vitae qui iusto sit harum aliquid quam, accusamus inventore enim explicabo repudiandae corporis, illo ipsum? Quisquam ducimus vero repellendus recusandae, ut est repudiandae, et delectus hic fugiat totam soluta sequi consequuntur nisi corrupti saepe, nostrum officiis.</p>
            <div>
            <button className="btn btn-success">Read More</button>
            </div>
            </div>

            <div className="row mt-5">
                <div className="col-8">
                    <HeroList selectList = {selectList}/>
                </div>
                <div className="col-4">
                    <HeroCard  selectCard = {hCard}/>
                </div>
            </div>

        </div>
        </>
    )
}