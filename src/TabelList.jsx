import TabelItem from "./TabelItem";

function TabelList({data}) {
    return(
        <div>
            {
                data.map((Item, index, Number) => (
                    <TabelItem key={index, Number} {...Item}/>
                ))
            }
        </div>
    );
}

export default TabelList;