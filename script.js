//The user will enter a date. Use that date to get the NASA picture of the day from that date! https://api.nasa.gov/
const url = "https://api.nasa.gov/"

document.querySelector('button').addEventListener('click', getPicture)
 function getPicture(){

let dateEntered = document.querySelector('input').value

fetch(`https://api.nasa.gov/planetary/apod?api_key=LXDkRYYEgjqpdT66luVpERq76VxSKVpZwtRb0ZAq&date=${dateEntered}`)
    .then(res => res.json()) // parse response as JSON
    .then(data => {
      console.log(data)
      if (data.media_type === 'image'){
      document.querySelector('img').src = data.hdurl
      document.querySelector('h2').innerText = data.title
      document.querySelector('p').innerText = data.explanation}
    
      else if  (data.media_type === 'video'){
        document.querySelector('video').src = data.url            
          document.querySelector('h2').innerText = data.title
       document.querySelector('p').innerText = data.explanation}
     
  
 })
  
    .catch(err => {
        console.log(`error ${err}`)
    });
}
