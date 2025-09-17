const dateElement = document.getElementById("date");
console.log(dateElement);

let currentDate = new Date();

console.log(currentDate);

let dateOptions = {year: "numeric", month: "long", day: "numeric"};

dateElement.innerHTML = currentDate.toLocaleDateString("en-US", dateOptions);

const url ='https://twitter-trends5.p.rapidapi.com/twitter/request.php';
const options = {
    method:'POST',
    headers: {
	'x-rapidapi-key': '00517e8778msh4258a7b5158e3cfp17afbbjsn996f1cb0adb1',
	'x-rapidapi-host': 'twitter-trends5.p.rapidapi.com',
	'Content-Type': 'application/x-www-form-urlencoded'
},
body: new URLSearchParams({woeeid:'23424934'})
};

fetch(url, options).then(res => res.json()).then(data => {
console.log(data);

let graphData = [];

for (let i =0; i< 25; i++){
    graphData.push({
        name: data.trends[i].name,
        volume: data.trends[i].volume
    })
}

for (let i = 0; i < graphData.length; i++) {
console.log(graphData[i]);
console.log(graphData[i].name);
console.log(graphData[i].queryUrl);
console.log(graphData[i].volume);
}

let topics = graphData.map(object => {
console.log(object);
console.log(object.name);
return object.name;
})

console.log(topics);

let volumes = graphData.map(object => {
console.log(object);
console.log(object.name);
return object.volume;
})

console.log(volumes);

const myChart = document.getElementById("myChart");

let barChart = new Chart(myChart, {
	type: 'bar',
	data: {
	    labels: topics,
	    datasets: [{
		    label: '# of Tweeets',
			data: volumes,
			borderWidth: 2,
            backgroundColor: [
		    		'rgba(255, 99, 132, 0.2)',
		    		'rgba(255, 159, 64, 0.2)',
		    		'rgba(255, 205, 86, 0.2)',
		    		'rgba(75, 192, 192, 0.2)',
		    		'rgba(54, 162, 235, 0.2)',
		    		'rgba(153, 102, 255, 0.2)',
		    		'rgba(201, 203, 207, 0.2)'
		        ],
		        borderColor: [
		    		'rgb(255, 99, 132)',
		    		'rgb(255, 159, 64)',
		    		'rgb(255, 205, 86)',
		    		'rgb(75, 192, 192)',
		    		'rgb(54, 162, 235)',
		    		'rgb(153, 102, 255)',
		    		'rgb(201, 203, 207)'
		        ],
		        hoverBackgroundColor: [
		        	'rgb(255, 99, 132)',
		        	'rgb(255, 159, 64)',
		        	'rgb(255, 205, 86)',
		        	'rgb(75, 192, 192)',
		        	'rgb(54, 162, 235)',
		        	'rgb(153, 102, 255)',
		        	'rgb(201, 203, 207)'
		        ]
		    }]
		},
		options: {
		 scales: {
			y: {
				beginAtZero: true
		    }
	    },
        indexAxis: 'y'
	}
});
})


