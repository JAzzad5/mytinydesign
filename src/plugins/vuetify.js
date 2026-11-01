// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'

const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          background: '#fffaf3',
          primary: '#ff6b9d',
          secondary: '#2f8f86',
          accent: '#b998d6',
          success: '#25d366',
        },
      },
    },
  },
})

export default vuetify
