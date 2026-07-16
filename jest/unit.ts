import { render, screen } from '@testing-library/react';
import { SubmitButton, ButtonVariant } from 'shared/ui/SubmitButton/SubmitButton';


// ========================================================================
// тест 1: Проверка рендера с переданным текстом
// ========================================================================

describe('SubmitButton', () => {
    test('Should render button with provided text', () => {
        render(<SubmitButton>Click Me</SubmitButton>);
        expect(screen.getByText('Click Me')).toBeInTheDocument();
    });


// ========================================================================
// тест 2: Проверка применения CSS-класса для темы
// ========================================================================

    test('Should apply correct class for primary variant', () => {
        render(<SubmitButton variant={ButtonVariant.PRIMARY}>Primary</SubmitButton>);
        expect(screen.getByText('Primary')).toHaveClass('primary');
    });
});