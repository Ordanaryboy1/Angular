// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { WeatherService } from '../../services/weather.service';

// @Component({
//   selector: 'app-weather',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './weather.component.html',
//   styleUrls: ['./weather.component.css']
// })
// export class WeatherComponent {

//   city = '';
//   weatherData: any;

//   constructor(private weatherService: WeatherService) {}

//   searchWeather() {

//     this.weatherService.getWeather(this.city)
//       .subscribe((data:any) => {

//         console.log(data);
//         this.weatherData = data;

//       });

//   }

// }


import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../../services/weather.service';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css']
})
export class WeatherComponent {

  city = '';
  weatherData: any;

  constructor(private weatherService: WeatherService) {}

  searchWeather() {
    this.weatherService.getWeather(this.city)
      .subscribe((data: any) => {
        console.log(data);
        this.weatherData = data;
      });
  }

}