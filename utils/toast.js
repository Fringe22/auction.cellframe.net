import { useToast } from 'vue-toastification'
import '~/assets/styles/modules/toast.scss'
import SuccessIcon from '~/components/UI/SuccessIcon.vue'

const toast = useToast()

const defaultOptions = {
  timeout: 1500,
  closeOnClick: true,
  pauseOnFocusLoss: true,
  pauseOnHover: true,
  draggable: true,
  draggablePercent: 0.6,
  showCloseButtonOnHover: false,
  hideProgressBar: true,
  closeButton: false,
  rtl: false,
  containerClassName: 'my-container-class',
}

export const successToast = ( text, options ) => {
  toast.success( text, {
    ...defaultOptions,
    ...options,
    position: 'top-right',
    icon: SuccessIcon,
  } )
}

export const errorToast = ( text, options ) => {
  toast.error( text, {
    ...defaultOptions,
    ...options,
    position: 'top-right',
    icon: true,
  } )
}

export const copyToast = ( text, options ) => {
  toast.info( text, {
    position: 'top-center',
    ...defaultOptions,
    ...options,
    icon: SuccessIcon,
  } )
}
