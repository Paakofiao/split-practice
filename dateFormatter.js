
const dates = ["2024-4-20","2024-5-25","2025-9-10","2025-8-10"];
 
 const result = dates.map(formatDate);
 
 console.log(result);

function formatDate(element){
    const info = element.split("-");
    return `${info[1]}/${info[2]}/${info[0]}`;
}