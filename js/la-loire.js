// ** DOM READY
document.addEventListener('DOMContentLoaded', function() {
    console.log('dom ready');

    // click image
    const audioEau = document.getElementById("audioEau");
    const zoneriver = document.querySelectorAll(".cls-1");
    const river = document.getElementById("eau");
    const riverB = document.getElementById("eauB");
    zoneriver.forEach(function(zoneriver){
        zoneriver.addEventListener("click", function(){
            console.log('click on svg river');
            //
           if (audioEau.paused) {
                audioEau.play();
           } else {
               audioEau.pause();
           }
           //
           if(riverB.style.opacity == 0){
            river.style.opacity = 0;
            riverB.style.opacity = 1;
        } else {
            river.style.opacity = 1;
            riverB.style.opacity = 0;
        }
        });
    });
    
    const audioCiel = document.getElementById("audioCiel");
    const zonesky = document.querySelectorAll(".cls-2");
    const sky = document.getElementById("ciel");
    const skyB = document.getElementById("cielB");
    zonesky.forEach(function(zonesky){
        zonesky.addEventListener("click", function(){
            console.log('click on svg sky');
            //
           if (audioCiel.paused) {
               audioCiel.play();
           } else {
               audioCiel.pause();
           }
           //
           if(skyB.style.opacity == 0){
            sky.style.opacity = 0;
            skyB.style.opacity = 1;
        } else {
            sky.style.opacity = 1;
            skyB.style.opacity = 0;
        }
        });
    });

    const audioNuage = document.getElementById("audioNuage");
    const zoneclouds = document.querySelectorAll(".cls-3");
    const clouds = document.getElementById("nuage");
    const cloudsB = document.getElementById("nuageB");
    zoneclouds.forEach(function(zoneclouds){
        zoneclouds.addEventListener("click", function(){
            console.log('click on svg cloud');
            //
           if (audioNuage.paused) {
               audioNuage.play();
           } else {
               audioNuage.pause();
           }
            //
            if(cloudsB.style.opacity == 0){
                clouds.style.opacity = 0;
                cloudsB.style.opacity = 1;
            } else {
                clouds.style.opacity = 1;
                cloudsB.style.opacity = 0;
            }
        });
    });

    const audioSable = document.getElementById("audioSable");
    const zonesend = document.querySelectorAll(".cls-4");
    const send = document.getElementById("sable");
    const sendB = document.getElementById("sableB");
    zonesend.forEach(function(zonesend){
        zonesend.addEventListener("click", function(){
            console.log('click on svg send');
            //
           if (audioSable.paused) {
               audioSable.play();
           } else {
               audioSable.pause();
           }
            //
            if(sendB.style.opacity == 0){
                send.style.opacity = 0;
                sendB.style.opacity = 1;
            } else {
                send.style.opacity = 1;
                sendB.style.opacity = 0;
            }
        });
    });

    const audioPont = document.getElementById("audioPont");
    const zonebridge = document.querySelectorAll(".cls-6");
    const bridge = document.getElementById("pont");
    const bridgeB = document.getElementById("pontB");
    zonebridge.forEach(function(zonebridge){
        zonebridge.addEventListener("click", function(){
            console.log('click on svg bridge');
            //
           if (audioPont.paused) {
               audioPont.play();
           } else {
               audioPont.pause();
           }
           //
           if(bridgeB.style.opacity == 0){
            bridge.style.opacity = 0;
            bridgeB.style.opacity = 1;
        } else {
            bridge.style.opacity = 1;
            bridgeB.style.opacity = 0;
        }
        });
    });

    const audioArbre = document.getElementById("audioArbre");
    const zonetrees = document.querySelectorAll(".cls-5 , .cls-7");
    const tree1 = document.getElementById("arbre1");
    const tree1B = document.getElementById("arbre1B");
    const tree2 = document.getElementById("arbre2");
    const tree2B = document.getElementById("arbre2B");
    zonetrees.forEach(function(zonetrees){
        zonetrees.addEventListener("click", function(){
            console.log('click on svg tree');
            //
           if (audioArbre.paused) {
               audioArbre.play();
           } else {
               audioArbre.pause();
           }
           //
           if(tree1B.style.opacity == 0){
            tree1.style.opacity = 0;
            tree1B.style.opacity = 1;
        } else {
            tree1.style.opacity = 1;
            tree1B.style.opacity = 0;
        }
        //
        if(tree2B.style.opacity == 0){
            tree2.style.opacity = 0;
            tree2B.style.opacity = 1;
        } else {
            tree2.style.opacity = 1;
            tree2B.style.opacity = 0;
        }
        });
    });


    // clic sur le bouton +
    const zoomin = document.getElementById('btn-plus');
    zoomin.addEventListener('click', function(){

        // on récupère la valeur de l'attribut data-scale de l'élément solarSystem
        // et avec parseInt() on en fait un chiffre entier
        let zoomLevel = parseInt(Loire.dataset.scale);
        // on ajoute 10 à la valeur récupérée
        zoomLevel += 40;
        let scaleLevel = zoomLevel/100;
         
        // on écrit une nouvelle règle CSS dans solarSystem et on met à jour son attribut data-scale
        Loire.style.transform = "scale("+scaleLevel+")";
        Loire.dataset.scale= zoomLevel;      
    });

    // clic sur le bouton -
    const zoomout = document.getElementById('btn-minus');
    zoomout.addEventListener('click', function(){

        // meme chose que precedemment, mais en diminuant la valeur cette fois
        let zoomLevel = parseInt(Loire.dataset.scale);
        // on bloque le niveau de zoom a 10% minimum, sinon on ne dezoom pas
        if(zoomLevel >= 20){
            zoomLevel -= 40;
            let scaleLevel = zoomLevel/100;
            // 
            Loire.style.transform = "scale("+scaleLevel+")";
            Loire.dataset.scale = zoomLevel;
        }
    });    
});