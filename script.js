
const enterButton = document.querySelector(".enter-button");
const welcomePage = document.querySelector(".welcome");
const birthdayPage = document.querySelector(".birthday-page");
const wonderlandPage = document.querySelector(".wonderland-page");
const wonderlandPage2 = document.querySelector(".wonderland-page-2");
const wonderlandPage3 = document.querySelector(".wonderland-page-3");
const wonderlandPage4 = document.querySelector(".wonderland-page-4");
const wonderlandPage5 = document.querySelector(".wonderland-page-5");
const finalpage = document.querySelector(".finalpage");
const end = document.querySelector(".end");
const secretPage1 = document.querySelector(".secret-page");
const secretPage2 = document.querySelector(".secret-page-2");
const secretPage3 = document.querySelector(".secret-page-3");
const secretPage4 = document.querySelector(".secret-page-4");
const secretPage5 = document.querySelector(".secret-page-5");
const secretPage6 = document.querySelector(".secret-page-6");
const secretPage7 = document.querySelector(".secret-page-7");
const secretPage8 = document.querySelector(".secret-page-8");
const secretPage9 = document.querySelector(".secret-page-9");
const secretPage10 = document.querySelector(".secret-page-10");
const secretPage11 = document.querySelector(".secret-page-11");
const secretPage12 = document.querySelector(".secret-page-12");
const secretPage13 = document.querySelector("#secret-page-13");

enterButton.addEventListener("click", function() {

    welcomePage.style.display = "none";
    birthdayPage.style.display = "block";

    setTimeout(() => {
        birthdayPage.style.opacity = "1";
    }, 50);

});
function goToWonderland() {

    birthdayPage.style.opacity = "0";

    setTimeout(() => {

        birthdayPage.style.display = "none";

        wonderlandPage.style.display = "block";

        setTimeout(() => {
            wonderlandPage.style.opacity = "1";
        }, 50);

    }, 1500);
}
function nextWonderlandPage() {

    wonderlandPage.style.opacity = "0";

    setTimeout(() => {

        wonderlandPage.style.display = "none";
        wonderlandPage2.style.display = "block";

        const cat = document.querySelector(".cheshire-background");

        // Make absolutely sure the cat starts invisible
        cat.style.opacity = "0";

        setTimeout(() => {

            wonderlandPage2.style.opacity = "1";

            // Slowly reveal Cheshire
            setTimeout(() => {
                cat.style.transition = "opacity 9s ease-in";
                cat.style.opacity = "0.25";
            }, 1000);

        }, 50);

    }, 1500);

}
function goToQuestion3() {
    wonderlandPage2.style.opacity = "0";

    setTimeout(() => {
        wonderlandPage2.style.display = "none";
        wonderlandPage3.style.display = "block";

        setTimeout(() => {
            wonderlandPage3.style.opacity = "1";
        }, 50);
    }, 1500);
}
function goToQuestion4() {

    wonderlandPage3.style.opacity = "0";

    setTimeout(() => {

        wonderlandPage3.style.display = "none";
        wonderlandPage4.style.display = "block";

        setTimeout(() => {
            wonderlandPage4.style.opacity = "1";
        }, 50);

    }, 1500);
}
function goToQuestion5() {

    wonderlandPage4.style.opacity = "0";

    setTimeout(() => {

        wonderlandPage4.style.display = "none";
        wonderlandPage5.style.display = "block";

        setTimeout(() => {
            wonderlandPage5.style.opacity = "1";
        }, 50);

    }, 1500);
}
function goToSecret() {

    wonderlandPage3.style.display = "none";
    secretPage1.style.display = "block";

}
function nextSecretPage2() {

    secretPage1.style.display = "none";
    secretPage2.style.display = "block";

}
function nextSecretPage3() {

    secretPage2.style.display = "none";
    secretPage3.style.display = "block";

}
function nextSecretPage4() {

    secretPage3.style.display = "none";
    secretPage4.style.display = "block";

}
function nextSecretPage5() {

    secretPage4.style.display = "none";
    secretPage5.style.display = "block";

}
function nextSecretPage6() {

    secretPage5.style.display = "none";
    secretPage6.style.display = "block";

}
function nextSecretPage7() {

    secretPage6.style.display = "none";
    secretPage7.style.display = "block";

}
function nextSecretPage8() {

    secretPage7.style.display = "none";
    secretPage8.style.display = "block";

}
function nextSecretPage9() {

    secretPage8.style.display = "none";
    secretPage9.style.display = "block";

}
function nextSecretPage10() {

    secretPage9.style.display = "none";
    secretPage10.style.display = "block";

}
function nextSecretPage11() {

    secretPage10.style.display = "none";
    secretPage11.style.display = "block";

}
function nextSecretPage12() {

    secretPage11.style.display = "none";
    secretPage12.style.display = "block";

}
function nextSecretPage13() {

    secretPage12.style.display = "none";
    secretPage13.style.display = "block";

}
function goTofinalpage() {
    wonderlandPage5.style.opacity = "0";

    setTimeout(() => {
        wonderlandPage5.style.display = "none";
        finalpage.style.display = "block";

        setTimeout(() => {
            finalpage.style.opacity = "1";
        }, 50);
    }, 1500);
}
function goToEND() {

    finalpage.style.display = "none";
    end.style.display = "block";

}

/* RESPONSIVE 1920x1200 SCALING */

const designWidth = 1920;
const designHeight = 1200;

const scalablePages = [
    welcomePage,
    birthdayPage,
    wonderlandPage,
    wonderlandPage2,
    wonderlandPage3,
    wonderlandPage4,
    wonderlandPage5,
    finalpage
];

function resizeWebsite() {

    const scaleX = window.innerWidth / designWidth;
    const scaleY = window.innerHeight / designHeight;

    const scale = Math.min(scaleX, scaleY);

    scalablePages.forEach(page => {
        page.style.transform = `scale(${scale})`;
    });
}

resizeWebsite();

window.addEventListener("resize", resizeWebsite);