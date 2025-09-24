const app = Vue.createApp({
	
    data() {
      return {
        currentTab: 'overview',
		
		games: [
			{
				id: 1, 
				title: 'Running Game', 
				foto1: 'img/games/RunningGame/image0.png', 
				foto2: 'img/games/RunningGame/image1.png', 
				foto3: 'img/games/RunningGame/image2.png', 
				pcloud:"https://e.pcloud.link/publink/show?code=XZ7I4KZ3HOIVmiB63bKRnCbmAn9aSSyDQmy", 
				description: 'Schiva gli ostacoli e colleziona più monete che puoi.'	
			},
			
			
			{
				id: 2, 
				title: 'King Rush', 
				foto1: 'img/games/KingRush/image0.png', 
				foto2: 'img/games/KingRush/image1.png', 
				foto3: 'img/games/KingRush/image2.png', 
				pcloud: "https://e.pcloud.link/publink/show?code=XZfOTlZcOzgWVouK1jVtvWpWcgqNHoI4W6X", 
				description: 'Conquista la corona affrontando dei puzzle.'	
			},
			
			
			 {
				id: 3, 
				title: 'Invaders', 
				foto1: 'img/games/Invaders/image0.png', 
				foto2: 'img/games/Invaders/image1.png', 
				foto3: 'img/games/Invaders/image2.png', 
				pcloud:"https://e.pcloud.link/publink/show?code=XZMjhdZAm3HARdB2FBlzYRbxUReKFDbVQj7", 
				description: 'Distruggi le navicelle e sopravvivi più a lungo possibile.'	
			},
			
			{
				id: 4, 
				title: 'Racing Car Game', 
				foto1: 'img/games/RacingCarGame/image0.png', 
				foto2: 'img/games/RacingCarGame/image1.png', 
				foto3: 'img/games/RacingCarGame/image2.png', 
				pcloud:"https://e.pcloud.link/publink/show?code=XZLVJqZaKD2rdz4liQeTj7wbOiRhYRRwMkV", 
				description: 'Completa 2 giri nel minor tempo possibile e scala la classifica!'	
			},
			
			{
				id: 5, 
				title: 'Shooter Game', 
				foto1: 'img/games/ShooterGame/image0.png', 
				foto2: 'img/games/ShooterGame/image2.png', 
				foto3: 'img/games/ShooterGame/image3.png', 
				pcloud: "https://e.pcloud.link/publink/show?code=XZLbzqZXmNpeBgu00BNuQUNng7vxVEI9iJ7", 
				description: 'Elimina tutti i nemici ma senza farti scoprire!'	
			},
			
			{
				id: 6, 
				title: 'Block Puzzle', 
				foto1: 'img/games/BlockPuzzle/image0.png', 
				foto2: 'img/games/BlockPuzzle/image1.png', 
				foto3: 'img/games/BlockPuzzle/image2.png', 
				pcloud: "https://e.pcloud.link/publink/show?code=XZi9oqZi9SElwKOifLiHCoz45m1yLWalruX", 
				description: 'Distruggi più blocchi che puoi!'	
			}
		],

        Image: [
            {
				id: 2, 
				title: 'Rufy - One Piece', 
				foto: 'ArtImg/rufy.jpg'
			},
			
			
			{
				id: 3, 
				title: 'Kawaki - Boruto:NNG', 
				foto:'ArtImg/kawaki.jpg'
			},
			
			{
				id: 4, 
				title: 'Giorno Giovanna - JJBA', 
				foto:'ArtImg/Giorno.jpg'
			},
			
			{
				id: 5, 
				title: 'Yoriichi - Demon Slayer KNY', 
				foto:'ArtImg/Yoorichi.jpg'
			},
			
			{
				id: 6, 
				title: 'Boruto - Boruto:NNG', 
				foto:'ArtImg/Boruto.jpg'
			},
			
			{
				id: 7, 
				title: 'Emma - The Promised Neverland', 
				foto:'ArtImg/Emma.jpg'
			},
			
			{
				id: 8, 
				title: 'Eren - Shingeki no Kiyojin', 
				foto:'ArtImg/Eren.jpg'
			},
			
			{
				id: 9, 
				title: 'Sukuna - Jujutsu Kaisen', 
				foto:'ArtImg/Sukuna.jpg'
			},
			
			{
				id: 10, 
				title: 'Mai Sakurajima - Bunnygirl Senpai', 
				foto:'ArtImg/Mai.jpg'
			},
			
			{
				id: 11, 
				title: 'Gon & Killua - HxH', 
				foto:'ArtImg/GonKillua.jpg'
			},
			
			{
				id: 12, 
				title: 'Sesshomaru - InuYasha', 
				foto:'ArtImg/Sesshomaru.jpg'
			},
			
			{
				id: 13, 
				title: 'Naruto - Boruto:NNG', 
				foto:'ArtImg/Naruto.jpg'
			},
			
			{
				id: 14, 
				title: 'Sesshomaru - InuYasha', 
				foto:'ArtImg/Sesshomaru1.jpg'
			},
			
			{
				id: 15, 
				title: 'Boruto - Boruto:NNG', 
				foto:'ArtImg/Boruto1.jpg'
			}
        ],
		
		Coding: [
			{
				id: 1,
				language: "HTML",
				icon: "img/icons/unity.png",
				skillLevel: "5"
			},
			{
				id: 2,
				language: "HTML",
				icon: "img/icons/unity.png",
				skillLevel: "5"
			},
			{
				id: 3,
				language: "HTML",
				icon: "img/icons/unity.png",
				skillLevel: "5"
			}
		]
      }
    },
	
	methods: {
		scarica(game){
			console.log("Pulsante premuto per il game", this.game);
			window.open(game.pcloud);
		},
		getGameSize(){
			return this.games.length;
		}	
	}
	
	
  })
app.component('slider', {
  props: ['chiave','foto1','foto2','foto3'],
  template: `<section :id="'slider_'+chiave" class="splide" aria-label="Splide Basic HTML Example"><div class="splide__track"><ul class="splide__list"><li class="splide__slide"><img :src="foto1"></li><li class="splide__slide"><img :src="foto2"></li><li class="splide__slide"><img :src="foto3"></li></ul></div></section>`, 

}); 


const mountedApp = app.mount('#app');

for(var i = 1; i<=mountedApp.getGameSize(); i++){
	var tmp = "#slider_"+i;
	new Splide(tmp).mount();
}
