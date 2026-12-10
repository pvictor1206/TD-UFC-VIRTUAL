import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import LessonRenderer from './LessonRenderer';
import { SECTION_CATALOG } from './sectionCatalog';
import { createBlankLesson, SAMPLE_LESSON } from './blankLesson';

describe('LessonRenderer', () => {
  it('renders the lesson title and objective', () => {
    render(<LessonRenderer content={{ aula: '1', titulo: 'Título de teste', objetivo: 'Objetivo de teste', sections: [] }} />);
    expect(screen.getByText('Título de teste')).toBeInTheDocument();
    expect(screen.getByText('Objetivo de teste')).toBeInTheDocument();
  });

  it('renders nothing (no crash) for an empty lesson', () => {
    render(<LessonRenderer content={createBlankLesson()} />);
  });

  it('renders every block type from the sample lesson without crashing', () => {
    render(<LessonRenderer content={SAMPLE_LESSON} />);
    expect(screen.getByText(SAMPLE_LESSON.titulo)).toBeInTheDocument();
  });

  it('células das tabelas mostram negrito, itálico e lista com marcadores', () => {
    const { container } = render(
      <LessonRenderer
        content={{
          aula: '1', titulo: 'T', objetivo: '',
          sections: [
            { type: 'data_table', headers: ['A'], rows: [['**Foucault**\n• exército\n• escola']] },
            { type: 'comparison_table', leftHeader: 'E', rightHeader: 'D', rows: [{ left: '*corpo*', right: '• fábrica\n• prisão' }] },
          ],
        }}
      />,
    );
    expect(container.querySelector('strong').textContent).toBe('Foucault');
    expect(container.querySelector('em').textContent).toBe('corpo');
    ['exército', 'escola', 'fábrica', 'prisão'].forEach((t) => expect(screen.getByText(t)).toBeInTheDocument());
    expect(screen.getAllByText('●')).toHaveLength(4);
    expect(container.querySelector('table').textContent).not.toContain('•');
    expect(screen.getByText('prisão').closest('.grid').textContent).not.toContain('•');
  });

  it('citação de destaque mostra negrito e lista com marcadores', () => {
    const { container } = render(
      <LessonRenderer
        content={{
          aula: '1', titulo: 'T', objetivo: '',
          sections: [{ type: 'conclusion', text: 'A **técnica** se enraíza em:\n• culturas\n• corpos', author: 'Yuk Hui' }],
        }}
      />,
    );
    expect(container.querySelector('strong').textContent).toBe('técnica');
    expect(screen.getByText('culturas')).toBeInTheDocument();
    expect(screen.getAllByText('●')).toHaveLength(2);
    expect(screen.getByText('Yuk Hui')).toBeInTheDocument();
    expect(container.querySelector('p p, p div')).toBeNull(); // nada de bloco dentro de <p>
  });

  it.each([
    ['linha do tempo', (T) => ({ type: 'timeline', items: [{ ano: '1990', autor: 'A', evento: T }] })],
    ['caixa de referência', (T) => ({ type: 'reference_box', text: T, citation: 'Fonte, 2005' })],
    ['quiz', (T) => ({ type: 'quiz', questions: [{ text: T, options: ['x'], correctAnswer: 'x' }] })],
    ['chamada para ação', (T) => ({ type: 'cta', message: T, buttonLabel: 'ir', href: '#' })],
    ['teste de código', (T) => ({ type: 'code_quiz', question: T, code: 'print(1)', language: 'python', options: ['1'], correct: '1', explanation: '' })],
  ])('%s mostra negrito e lista com marcadores', (nome, bloco) => {
    const { container } = render(
      <LessonRenderer showAccessibilityControls={false} content={{ aula: '1', titulo: 'T', objetivo: '', sections: [bloco('veja **isto**:\n• um\n• dois')] }} />,
    );
    if (nome === 'linha do tempo') fireEvent.click(screen.getByRole('button', { name: /Revelar detalhes/ }));
    expect(container.querySelector('strong').textContent).toBe('isto');
    expect(screen.getAllByText('●')).toHaveLength(2);
    expect(screen.getByText('um').textContent).toBe('um');
    expect(container.querySelector('p p, p div')).toBeNull(); // nada de bloco dentro de <p>
    if (nome === 'caixa de referência') expect(screen.getByText('— Fonte, 2005')).toBeInTheDocument();
  });

  it('has a default value factory for every catalog entry that includes its own type', () => {
    SECTION_CATALOG.forEach((definition) => {
      const data = definition.defaultData();
      expect(data.type).toBe(definition.type);
    });
  });
});
