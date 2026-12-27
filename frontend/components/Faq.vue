<script setup>
import { ref } from "vue";

const openQuestion = ref(null);

const toggleQuestion = (index) => {
  openQuestion.value = openQuestion.value === index ? null : index;
};

const questions = [
  {
    title: "¿Cómo encontrar un versículo o libro específico?",
    description:
      "Puedes usar el buscador en la parte superior de la página para ingresar el nombre del libro. A medida que escribes, el sistema te mostrará sugerencias para encontrar rápidamente el pasaje que buscas."
  },
  {
    title: "¿Por qué leer la Biblia online?",
    description:
      "Leer la Biblia online te permite acceder a la Palabra de Dios desde cualquier lugar. Además, puedes buscar versículos, guardar favoritos, resaltar textos y personalizar tu experiencia."
  },
  {
    title: "¿Necesito registrarme para usar la plataforma?",
    description:
      "No. Puedes leer la Biblia, guardar favoritos, notas y resaltados sin crear una cuenta."
  },
  {
    title: "¿Puedo compartir versículos?",
    description:
      "Sí. Puedes copiar el versículo o compartirlo fácilmente con tus amigos mediante las opciones disponibles."
  },
  {
    title: "¿De dónde proviene el contenido bíblico?",
    description:
      "El texto bíblico proviene de Midvash API, utilizando la revisión Reina-Valera 1909 (RVR1909), que es de dominio público y puede usarse y compartirse libremente, incluso para generación de audio."
  },
  {
    title: "¿Funciona en dispositivos móviles?",
    description:
      "Sí. Puedes usar el lector desde cualquier dispositivo: computadora, tablet o celular. La lectura se adapta sola al tamaño de tu pantalla, así que siempre se ve cómoda y ordenada. Para que todo funcione rápido y sin trabas en teléfonos, algunas funciones más pesadas —como las anotaciones y el reproductor de Spotify— están disponibles solo en computadoras. Esto ayuda a que la experiencia en el celular sea más liviana y fluida."
  }
];
</script>

<template>
  <section
    id="faq"
    class="py-24 px-6 bg-bg1 mx-auto"
  >
    <div class="max-w-4xl mx-auto">

      <h2 class="h2">
        Preguntas Frecuentes
      </h2>

      <h4 class="h4 w-[60%]">
        Resolvemos las dudas más comunes para que disfrutes de una mejor experiencia leyendo la Biblia
      </h4>

      <div class="mt-10 max-w-4xl mx-auto space-y-4">

        <div
          v-for="(question, index) in questions"
          :key="index"
          class="overflow-hidden rounded-2xl border transition-all duration-300 ease-out ms:w-[60%] md:w-[80%] mx-auto"
          :class="[
            openQuestion === index
              ? 'border-border1'
              : 'border-border2 bg-transparent'
          ]"
        >

          <button
            @click="toggleQuestion(index)"
            class="group flex w-full items-center justify-between px-7 py-2 transition-all duration-300"
            :class="openQuestion === index ? '-translate-y-[1px]' : ''"
          >

            <h3
              class="paragraph font-semibold"
              :class="
                openQuestion === index
                  ? 'text-text2'
                  : 'text-text1 group-hover:text-text2'
              "
            >
              {{ question.title }}
            </h3>

            <div
              class="flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300"
              :class="
                openQuestion === index
                  ? ' rotate-45'
                  : ''
              "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="icon-line"
                viewBox="0 0 24 24"
                stroke-width="1"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 5l0 14" />
                <path d="M5 12l14 0" />
              </svg>
            </div>

          </button>

          <!-- Contenido -->
          <Transition
            enter-active-class="transition-all duration-1000 ease-out"
            leave-active-class="transition-all duration-500 ease-in"

            enter-from-class="
            opacity-0
            -translate-y-2
            scale-[0.98]
            max-h-0
            "

            enter-to-class="
            opacity-100
            translate-y-0
            scale-100
            max-h-96
            "

            leave-from-class="
            opacity-100
            translate-y-0
            scale-100
            max-h-96
            "

            leave-to-class="
            opacity-0
            -translate-y-2
            scale-[0.98]
            max-h-0
            "
          >

            <div
              v-if="openQuestion === index"
              class="overflow-hidden"
            >
              <div class="flex">

                <div
                  class="ml-7 mr-2 mb-2 w-1 h-auto rounded-full bg-bg4"
                ></div>

                <div
                  class="paragraph-2 mb-2 pr-2"
                >
                  {{ question.description }}
                </div>

              </div>

            </div>

          </Transition>

        </div>

      </div>

    </div>

  </section>
</template>