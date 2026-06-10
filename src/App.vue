<script setup>
import { ref, computed, onMounted } from 'vue'
import { DotLottieVue } from '@lottiefiles/dotlottie-vue'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import FixedPopover from '@/components/FixedPopover.vue'
import WeatherCanvas from '@/components/WeatherCanvas.vue'
import { useWeather } from '@/lib/weatherService'


const contentShow = ref(0);
const manualBackground = ref(null);

// Weather system
const { activeEffect, setManualWeather, initWeather } = useWeather()
onMounted(() => {
  initWeather()
})

// Function to handle SVG/image click
const showContent = (contentId) => {
  contentShow.value = contentId;
}

// Function to close content
const closeContent = () => {
  contentShow.value = 0;
}

// Function to set manual background override
const setBackground = (backgroundName) => {
  manualBackground.value = backgroundName;
}

// Function to get the current time period (morning, day, evening)
const getBackgroundImage = () => {
  // If user has manually selected a background, use that
  if (manualBackground.value) {
    return manualBackground.value;
  }
  
  // Otherwise, use time-based logic
  const hour = new Date().getHours()
  
  if (hour >= 5 && hour < 9) {
    return 'bg_morning.jpg'
  } else if (hour >= 9 && hour < 18) {
    return 'bg_day.jpg'
  } else {
    return 'bg_evening.jpg'
  }
}

// Computed property for the background image URL
const backgroundImage = computed(() => {
  const imageName = getBackgroundImage()
  return `url(/${imageName})`
})

// Style binding for the root element
const rootStyle = computed(() => ({
  backgroundImage: backgroundImage.value,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundAttachment: 'fixed'
}))
</script>

<template>
  <div :style="rootStyle" class="w-full h-screen flex flex-col overflow-hidden">
    <div class="clouds w-full flex flex-row shrink-0 justify-around items-center flex-wrap gap-2 md:gap-6 p-2 md:p-4 z-10">
        <DotLottieVue style="width: 100%; height: 33%; position: fixed; top: 0; left: 0; pointer-events: none;" autoplay loop src="https://lottie.host/2e91f4e5-8c07-4076-b588-4c797047242b/mGegLyenT5.lottie" />
        <!-- CLOUD 1 -->
        
        <svg @click="showContent(1)" class="w-[45%] md:w-[22%] h-auto max-w-90 cursor-pointer animate-[animate-cloud_5s_ease-in-out_infinite_alternate]" viewBox="-20 0 700 420" xmlns="http://www.w3.org/2000/svg">

            <defs>
                <clipPath id="cloud1Clip">
                    <path
                        d="
                        M170 300
                        C90 300, 60 250, 60 210
                        C60 160, 100 120, 150 125
                        C165 70, 220 40, 290 55
                        C340 10, 430 20, 470 80
                        C560 70, 630 120, 630 200
                        C670 220, 670 310, 590 320
                        C560 370, 480 380, 430 350
                        C390 390, 300 390, 250 350
                        C210 370, 150 350, 170 300
                        Z
                        "
                    />
                </clipPath>
            </defs>

            <!-- SHADOW -->
            <path
                fill="#F2D7AA"
                transform="translate(3 4)"
                d="
                    M170 300
                    C90 300, 60 250, 60 210
                    C60 160, 100 120, 150 125
                    C165 70, 220 40, 290 55
                    C340 10, 430 20, 470 80
                    C560 70, 630 120, 630 200
                    C670 220, 670 310, 590 320
                    C560 370, 480 380, 430 350
                    C390 390, 300 390, 250 350
                    C210 370, 150 350, 170 300
                    Z
                "
            />

            <!-- IMAGE -->
            <image
                href="https://picsum.photos/360/220"
                width="700"
                height="420"
                preserveAspectRatio="xMidYMid slice"
                clip-path="url(#cloud1Clip)"
            />

            <!-- OUTLINE -->
            <path
                fill="none"
                stroke="#000"
                stroke-width="0"
                stroke-linejoin="round"
                stroke-linecap="round"
                d="
                    M170 300
                    C90 300, 60 250, 60 210
                    C60 160, 100 120, 150 125
                    C165 70, 220 40, 290 55
                    C340 10, 430 20, 470 80
                    C560 70, 630 120, 630 200
                    C670 220, 670 310, 590 320
                    C560 370, 480 380, 430 350
                    C390 390, 300 390, 250 350
                    C210 370, 150 350, 170 300
                    Z
                "
            />
        </svg>

        <!-- CLOUD 2 -->
        <svg @click="showContent(2)" class="w-[45%] md:w-[22%] h-auto max-w-90 cursor-pointer animate-[animate-cloud2_7s_ease-in-out_infinite_alternate]" viewBox="20 0 700 420" xmlns="http://www.w3.org/2000/svg">

            <defs>
                <clipPath id="cloud2Clip">
                    <path
                        d="
                        M100 280
                        C40 280, 20 240, 25 200
                        C30 140, 80 100, 140 105
                        C150 50, 200 20, 270 30
                        C310 10, 380 15, 420 50
                        C480 35, 560 60, 590 120
                        C650 110, 680 160, 680 220
                        C680 280, 640 330, 570 340
                        C550 380, 480 390, 420 360
                        C380 390, 310 395, 260 370
                        C220 390, 140 380, 100 280
                        Z
                        "
                    />
                </clipPath>
            </defs>

            <!-- SHADOW -->
            <path
                fill="#F2D7AA"
                transform="translate(3 4)"
                d="
                    M100 280
                    C40 280, 20 240, 25 200
                    C30 140, 80 100, 140 105
                    C150 50, 200 20, 270 30
                    C310 10, 380 15, 420 50
                    C480 35, 560 60, 590 120
                    C650 110, 680 160, 680 220
                    C680 280, 640 330, 570 340
                    C550 380, 480 390, 420 360
                    C380 390, 310 395, 260 370
                    C220 390, 140 380, 100 280
                    Z
                "
            />

            <!-- IMAGE -->
            <image
                href="https://picsum.photos/360/220?random=2"
                width="700"
                height="420"
                preserveAspectRatio="xMidYMid slice"
                clip-path="url(#cloud2Clip)"
            />

            <!-- OUTLINE -->
            <path
                fill="none"
                stroke="#eafaf7"
                stroke-width="0"
                stroke-linejoin="round"
                stroke-linecap="round"
                d="
                    M100 280
                    C40 280, 20 240, 25 200
                    C30 140, 80 100, 140 105
                    C150 50, 200 20, 270 30
                    C310 10, 380 15, 420 50
                    C480 35, 560 60, 590 120
                    C650 110, 680 160, 680 220
                    C680 280, 640 330, 570 340
                    C550 380, 480 390, 420 360
                    C380 390, 310 395, 260 370
                    C220 390, 140 380, 100 280
                    Z
                "
            />
        </svg>

        <!-- CLOUD 3 -->
        <svg @click="showContent(3)" class="w-[45%] md:w-[22%] h-auto max-w-90 cursor-pointer animate-[animate-cloud_6s_ease-in-out_infinite_alternate]" viewBox="50 0 700 420" xmlns="http://www.w3.org/2000/svg">

            <defs>
                <clipPath id="cloud3Clip">
                    <path
                        d="
                        M200 320
                        C120 320, 70 280, 60 230
                        C40 200, 50 150, 100 140
                        C110 80, 160 50, 230 60
                        C250 20, 320 10, 380 40
                        C420 15, 480 20, 510 60
                        C570 40, 640 80, 650 150
                        C680 140, 700 180, 700 230
                        C700 310, 650 360, 580 370
                        C560 390, 510 395, 470 375
                        C440 400, 370 405, 320 385
                        C280 405, 220 405, 200 320
                        Z
                        "
                    />
                </clipPath>
            </defs>

            <!-- SHADOW -->
            <path
                fill="#F2D7AA"
                transform="translate(3 4)"
                d="
                    M200 320
                    C120 320, 70 280, 60 230
                    C40 200, 50 150, 100 140
                    C110 80, 160 50, 230 60
                    C250 20, 320 10, 380 40
                    C420 15, 480 20, 510 60
                    C570 40, 640 80, 650 150
                    C680 140, 700 180, 700 230
                    C700 310, 650 360, 580 370
                    C560 390, 510 395, 470 375
                    C440 400, 370 405, 320 385
                    C280 405, 220 405, 200 320
                    Z
                "
            />

            <!-- IMAGE -->
            <image
                href="https://picsum.photos/360/220?random=3"
                width="700"
                height="420"
                preserveAspectRatio="xMidYMid slice"
                clip-path="url(#cloud3Clip)"
            />

            <!-- OUTLINE -->
            <path
                fill="none"
                stroke="#eafaf7"
                stroke-width="0"
                stroke-linejoin="round"
                stroke-linecap="round"
                d="
                    M200 320
                    C120 320, 70 280, 60 230
                    C40 200, 50 150, 100 140
                    C110 80, 160 50, 230 60
                    C250 20, 320 10, 380 40
                    C420 15, 480 20, 510 60
                    C570 40, 640 80, 650 150
                    C680 140, 700 180, 700 230
                    C700 310, 650 360, 580 370
                    C560 390, 510 395, 470 375
                    C440 400, 370 405, 320 385
                    C280 405, 220 405, 200 320
                    Z
                "
            />
        </svg>

        <!-- CLOUD 4 -->
        <svg @click="showContent(4)" class="w-[45%] md:w-[22%] h-auto max-w-90 cursor-pointer animate-[animate-cloud2_4s_ease-in-out_infinite_alternate]" viewBox="10 0 700 420" xmlns="http://www.w3.org/2000/svg">

            <defs>
                <clipPath id="cloud4Clip">
                    <path
                        d="
                        M150 310
                        C80 310, 40 270, 35 220
                        C25 170, 60 130, 110 125
                        C125 70, 180 35, 250 50
                        C280 25, 350 15, 410 45
                        C450 25, 520 30, 550 80
                        C610 60, 670 100, 680 170
                        C695 155, 710 190, 710 240
                        C710 300, 670 350, 600 360
                        C575 385, 510 390, 460 370
                        C430 395, 350 400, 300 375
                        C260 390, 180 385, 150 310
                        Z
                        "
                    />
                </clipPath>
            </defs>

            <!-- SHADOW -->
            <path
                fill="#F2D7AA"
                transform="translate(3 4)"
                d="
                    M150 310
                    C80 310, 40 270, 35 220
                    C25 170, 60 130, 110 125
                    C125 70, 180 35, 250 50
                    C280 25, 350 15, 410 45
                    C450 25, 520 30, 550 80
                    C610 60, 670 100, 680 170
                    C695 155, 710 190, 710 240
                    C710 300, 670 350, 600 360
                    C575 385, 510 390, 460 370
                    C430 395, 350 400, 300 375
                    C260 390, 180 385, 150 310
                    Z
                "
            />

            <!-- IMAGE -->
            <image
                href="https://picsum.photos/360/220?random=4"
                width="700"
                height="420"
                preserveAspectRatio="xMidYMid slice"
                clip-path="url(#cloud4Clip)"
            />

            <!-- OUTLINE -->
            <path
                fill="none"
                stroke="#eafaf7"
                stroke-width="0"
                stroke-linejoin="round"
                stroke-linecap="round"
                d="
                    M150 310
                    C80 310, 40 270, 35 220
                    C25 170, 60 130, 110 125
                    C125 70, 180 35, 250 50
                    C280 25, 350 15, 410 45
                    C450 25, 520 30, 550 80
                    C610 60, 670 100, 680 170
                    C695 155, 710 190, 710 240
                    C710 300, 670 350, 600 360
                    C575 385, 510 390, 460 370
                    C430 395, 350 400, 300 375
                    C260 390, 180 385, 150 310
                    Z
                "
            />
        </svg>
    </div>
    <div class="content w-full flex-1 flex flex-col justify-start md:justify-center items-center overflow-y-auto p-4 md:p-8 z-10 relative">
        <WeatherCanvas :effect="activeEffect" />
        <div v-show="contentShow === 1" id="content1" class="flex-col lg:flex-row flex w-full max-w-6xl h-auto md:h-5/6 min-h-min shrink-0 bg-gray-950 rounded-2xl border-2 border-black relative">
            <img src="/1.jpg" class="w-full md:w-auto h-64 md:h-full object-cover p-2 md:p-5 rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none" />
            <Card class="w-full m-0 lg:m-5 bg-[#F2D7AA] relative overflow-y-auto border-none md:border-solid">
                <button @click="closeContent" class="absolute top-3 right-3 text-gray-700 hover:text-gray-900 text-2xl leading-none font-bold z-10">&times;</button>
                <CardHeader>
                <CardTitle>Lorem Ipsum</CardTitle>
                <CardDescription>The standard Lorem Ipsum passage, used since the 1500s</CardDescription>
                </CardHeader>
                <CardContent>
                <p>
                    Duis sit amet sollicitudin ligula. Praesent nec nulla ac nisl lacinia ultricies at at nisi. Cras nisi tortor, ullamcorper vel eleifend eget, consequat id ligula. Integer libero leo, convallis at neque ac, convallis porta dolor. Nunc sed justo nec ante pretium aliquet sit amet at velit. Aenean pretium tellus massa, sit amet tempus ex elementum non. Sed cursus sagittis accumsan. Vestibulum ligula lectus, tincidunt eu venenatis ac, ultrices nec lectus. 
                </p>
                </CardContent>
                <CardFooter>
                <p>
                    Mauris mattis elit ut ligula suscipit interdum. Sed finibus sodales dignissim. Vestibulum ut odio quis ex sollicitudin congue. Aliquam volutpat venenatis metus, id tincidunt mauris pretium in. Etiam consequat congue congue. Nulla et diam sollicitudin, fermentum nunc ut, condimentum nulla. Praesent vitae neque quis dui faucibus fermentum. In convallis vitae metus quis tempor. Integer libero ligula, rhoncus sit amet dolor ac, vulputate faucibus odio. Quisque ultricies sem eros, non placerat diam hendrerit id. 
                </p>
                </CardFooter>
            </Card>
        </div>
        <div v-show="contentShow === 2" id="content2" class="flex-col lg:flex-row flex w-full max-w-6xl h-auto md:h-5/6 min-h-min shrink-0 bg-gray-950 rounded-2xl border-2 border-black relative">
            <img src="/2.jpg" class="w-full md:w-auto h-64 md:h-full object-cover p-2 md:p-5 rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none" />
            <Card class="w-full m-0 lg:m-5 bg-[#F2D7AA] relative overflow-y-auto border-none md:border-solid">
                <button @click="closeContent" class="absolute top-3 right-3 text-gray-700 hover:text-gray-900 text-2xl leading-none font-bold z-10">&times;</button>
                <CardHeader>
                <CardTitle>Section 1.10.32</CardTitle>
                <CardDescription>Section 1.10.32 of "de Finibus Bonorum et Malorum", written by Cicero in 45 BC</CardDescription>
                </CardHeader>
                <CardContent>
                <p>
                    Maecenas at pulvinar augue, vel sagittis orci. In augue justo, faucibus vitae sodales et, ullamcorper vitae metus. Curabitur rhoncus orci sit amet nisi congue, a pellentesque est imperdiet. Quisque vitae molestie turpis. Pellentesque augue neque, facilisis eu accumsan at, condimentum sit amet mi. Maecenas porttitor lorem erat, eu posuere tellus fringilla et. Fusce eu eros eget lacus pretium posuere. Sed tincidunt tortor a mi pharetra molestie. In hac habitasse platea dictumst. Ut elit arcu, luctus at fringilla sed, vehicula id magna. 
                </p><br/>
                <p>
                    Integer at lectus in lacus suscipit vehicula viverra quis mi. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Aliquam id dui diam. Aliquam rhoncus, massa non ullamcorper auctor, ante erat scelerisque dui, at congue magna neque a magna. Etiam ac tempus quam. Proin scelerisque neque nisi, eu mattis lacus lobortis ac. Cras nec pharetra enim. Curabitur hendrerit velit in commodo tincidunt. Morbi at commodo velit. Maecenas dictum risus ligula, id efficitur erat ultricies eu. Duis luctus placerat neque at fermentum. Nullam diam arcu, fringilla sit amet metus at, eleifend fringilla lacus. 
                </p>
                </CardContent>
                <CardFooter>
                <p>
                    Sed maximus dictum dui, non dignissim arcu luctus a. Nam ac mattis orci. Phasellus luctus felis id purus efficitur, in elementum risus porta. Aliquam pulvinar ornare risus ac consequat. Proin fermentum, est iaculis faucibus tempor, mauris nisi auctor augue, in bibendum augue elit varius magna. Donec egestas ligula at turpis efficitur, eget iaculis enim rutrum. Aenean faucibus iaculis imperdiet. Nam mollis mauris nunc, eu sollicitudin lectus volutpat a. Curabitur sit amet auctor eros, porttitor porta mi. Nam ut tellus pulvinar, mattis dolor sed, bibendum felis. Nulla eget pellentesque dolor, blandit facilisis augue. 
                </p>
                </CardFooter>
            </Card>
        </div>
        <div v-show="contentShow === 3" id="content3" class="flex-col lg:flex-row flex w-full max-w-6xl h-auto md:h-5/6 min-h-min shrink-0 bg-gray-950 rounded-2xl border-2 border-black relative">
            <img src="/3.png" class="w-full md:w-auto h-64 md:h-full object-cover p-2 md:p-5 rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none" />
            <Card class="w-full m-0 lg:m-5 bg-[#F2D7AA] relative overflow-y-auto border-none md:border-solid">
                <button @click="closeContent" class="absolute top-3 right-3 text-gray-700 hover:text-gray-900 text-2xl leading-none font-bold z-10">&times;</button>
                <CardHeader>
                <CardTitle>1914 translation by H. Rackham</CardTitle>
                <CardDescription>1914 translation by H. Rackham</CardDescription>
                </CardHeader>
                <CardContent>
                <p>
                    "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful. Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which toil and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain some advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying consequences, or one who avoids a pain that produces no resultant pleasure?"
                </p>
                </CardContent>
                <CardFooter class="flex flex-col md:flex-row flex-wrap justify-center gap-5">
                <img src="/worakls.jpg" class="object-cover h-40" />
                <img src="/worakls.jpg" class="object-cover h-40" />
                <img src="/worakls.jpg" class="object-cover h-40" />
                </CardFooter>
            </Card>
        </div>
        <div v-show="contentShow === 4" id="content4" class="flex-col lg:flex-row flex w-full max-w-6xl h-auto md:h-5/6 min-h-min shrink-0 bg-gray-950 rounded-2xl border-2 border-black relative">
            <img src="/4.jpg" class="w-full md:w-auto h-64 md:h-full object-cover p-2 md:p-5 rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none" />
            <Card class="w-full m-0 lg:m-5 bg-[#F2D7AA] relative overflow-y-auto border-none md:border-solid">
                <button @click="closeContent" class="absolute top-3 right-3 text-gray-700 hover:text-gray-900 text-2xl leading-none font-bold z-10">&times;</button>
                <CardHeader>
                <CardTitle>What is Lorem Ipsum?</CardTitle>
                <CardDescription>Where does it come from and Why do we use it?</CardDescription>
                </CardHeader>
                <CardContent class="text-sm">
                <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                </p><br/>
                <p>
                    It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).
                </p>
                </CardContent>
                <CardFooter class="text-sm">
                <p>Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.</p>
                </CardFooter>
            </Card>
        </div>
    </div>
    <FixedPopover @set-background="setBackground" @set-weather="setManualWeather" />
  </div>
</template>

<style scoped>
@import "tailwindcss";

.clouds {
  position: relative;
  overflow: hidden;
}

.clouds svg {
  z-index: 2;
}

.bird {
  pointer-events: none;
}

@keyframes bird-fly-ltr {
  from {
    left: -60px;
  }
  to {
    left: 100%;
  }
}

@keyframes bird-fly-rtl {
  from {
    right: -60px;
  }
  to {
    right: 100%;
  }
}
</style>
