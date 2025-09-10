function init()
{
    let arr = JSON.parse(localStorage.getItem('appointment_book_details'));
  if (!arr || !Array.isArray(arr)) return;
    let book=JSON.parse(localStorage.getItem('appointment_book_details'));
    function dis() {
        let con = document.querySelector("table");
        let temp = "";
        for (let i = 0; i < arr.length; i++) {
          temp += `<tr>
        <td>${book.user_name}</td>
        <td>${book.date}</td>
        <td>${book.time}</td>
        <td>${book.symptoms}</td>
      </tr>`;
        }
        con.innerHTML = temp;
      }
      dis();
}