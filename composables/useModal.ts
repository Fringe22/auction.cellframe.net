import { modalStates } from '~/const/modals'

const activeTab: Ref<string> = ref( '' )
const type: Ref<string> = ref( '' )
const isShowModal: Ref<boolean> = ref( false )
const modalList: Ref<{ [ key: string ]: boolean }> = ref( { ...modalStates } )
const data: Ref<Record<string, any>> = ref( {} )

export const toggleNoScroll = ( init: boolean = true ): void => {
  if( init ) {
    document?.body?.classList.add( 'noscroll' )
  } else {
    document?.body?.classList.remove( 'noscroll' )
  }
}

interface UseModalParams {
  modal: string
  type?: string
  data?: any
}

interface UseModalResult {
  activeTab: Ref<string>
  isShowModal: Ref<boolean>
  modalList: Ref<{ [ key: string ]: boolean }>
  data: Ref<Record<string, any>>
  type: Ref<string>
}

export function useModal( params: UseModalParams ): UseModalResult {
  if( isShowModal.value && params.modal === activeTab.value ) {
    useCloseAllModals()
    return { activeTab, isShowModal, modalList, data, type }
  }
  useCloseAllModals()

  if( params.modal in modalList.value ) {
    modalList.value[ params.modal ] = true
    activeTab.value = params.modal
    type.value = params.type || 'modal'
    data.value = params.data

    toggleNoScroll( true )
  }

  isShowModal.value = Object.values( modalList.value ).some( ( state ) => state )

  return { activeTab, isShowModal, modalList, data, type }
}

export function useCloseAllModals(): void {
  for ( const modal in modalList.value ) {
    if( Object.prototype.hasOwnProperty.call( modalList.value, modal ) ) {
      modalList.value[ modal ] = false
    }
  }
  activeTab.value = ''
  isShowModal.value = false
  toggleNoScroll( false )
}

export function useCloseModal( key?: string ): void {
  if( key ) {
    modalList.value[ key ] = false
  } else {
    for ( const modal in modalList.value ) {
      if( Object.prototype.hasOwnProperty.call( modalList.value, modal ) ) {
        modalList.value[ modal ] = false
      }
    }
  }
  activeTab.value = ''
  isShowModal.value = false
  data.value = {}
  toggleNoScroll( false )
}

export function confirmAction( value: boolean ): void {
  if( data.value.callback && typeof data.value.callback === 'function' ) {
    data.value.callback( value )
  }
}
