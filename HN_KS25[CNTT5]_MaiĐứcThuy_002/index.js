let testFilm = [
    {id : 1, name : Thỏ ,time: 19:00 , salary: 50.000 }
    {id : 2, name : Siêu nhân Gao ,time: 19:30 , salary: 150.000 }
    {id : 3, name : Bố già ,time: 20:00 , salary: 55.000 }
    {id : 4, name : Quỷ nhập tràng ,time: 21:30 , salary: 60.000 }
    {id : 5, name : Quỷ ăn tạng ,time: 23:00 , salary: 90.000 } 
]

function creatFilm(){
    let creatFilm = (
    )

}





function deleteFilm(){
    let id
    while(true){
        id prompt("mời nhập id cần xóa ");
    }
}
let choice;

do{
let choice = prompt (` 
    1.initialize movie list, display movies
    2.add film
    3.delete movie
    4.update movie
    5.find movies
    6.filter movies by showtime
    7.calculate the total movie ticket cost
    8.sort by price
    9.search by price range
    10.clean code `);
    


switch(choice)
    case 1:
        testFilm();
    break;

    case 2:
        creatFilm();
    break;

    case 3:
        deleteFilm();
    break;

    case 4:
        updateFilm();
    break;

    case 5:
        sreachFilm();
    break;

    case 6:
        timeFilm();
    break;

    case 7:
        fullFilm();
    break;

    case 8:
       arrangeMoney();
    break;

    case 9:
        sreachMoneyFilm():
    break;

    case 10:
    cleanCode
    break;

} while (choice !=10);