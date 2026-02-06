import { TranslatedLabel } from '@/common/constants/sessions/session-settings';
import { Button } from '@/components/ui/button';
import { useMainTranslations } from '@/language';

type IFooterProps = {
  disabled: boolean;
  cancelDisabled?: boolean;
  onClick: () => void;
  onCancelClick: () => void;
  cancelBtnText?: TranslatedLabel;
  saveBtnText?: TranslatedLabel;
  showLoader?: boolean;
};
const FormFooter = ({
  disabled,
  onClick,
  onCancelClick,
  cancelDisabled,
  cancelBtnText,
  saveBtnText,
  showLoader,
}: IFooterProps) => {
  const t = useMainTranslations();
  return (
    <div className='flex justify-end gap-x-3'>
      <Button
        type='button'
        variant={'outline'}
        onClick={onCancelClick}
        className={`w-fit hover:bg-white hover:text-primary/80 ${cancelBtnText ? 'border-[#D96A46] text-[#D96A46] hover:text-[#D96A46]/80 hover:bg-white' : 'border-primary text-primary'}`}
        disabled={cancelDisabled}
      >
        {cancelBtnText ? t(cancelBtnText) : t('cancel')}
      </Button>
      <Button
        type='submit'
        className='w-fit'
        disabled={disabled}
        onClick={onClick}
      >
        {disabled && showLoader && (
          <div className='w-5 h-5 border-2 border-gray-300 border-t-primary rounded-full animate-spin'></div>
        )}
        {saveBtnText ? t(saveBtnText) : t('saveChanges')}
      </Button>
    </div>
  );
};

export default FormFooter;
