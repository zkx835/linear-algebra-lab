import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ConceptFigure } from '@/components/learning/ConceptFigure';
import { ConceptIntro } from '@/components/learning/ConceptIntro';
import { getAllSections } from '@/data/curriculum';
import { concepts, type ConceptId } from '@/data/concepts';
import { SECTION_MODULES } from '@/data/chapters';

describe('几何导入', () => {
  it('首页、每节开头和第一节面积推导均有三个可独立阅读的图示', () => {
    const ids = ['home', 'area-proof', ...getAllSections().map(section => section.id)];
    expect(Object.keys(concepts).sort()).toEqual(ids.sort());
    for (const id of Object.keys(concepts) as ConceptId[]) {
      const intro = concepts[id];
      const html = renderToStaticMarkup(<ConceptIntro id={id} />);
      expect(html).toContain(intro.meaning);
      expect(html).toContain(intro.question);
      expect(html).toContain(intro.answer);
      expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
      expect(intro.views).toHaveLength(3);
      const figures = intro.views.map(([name, description], index) => {
        expect(html).toContain(name);
        expect(description.length).toBeGreaterThan(15);
        const svg = renderToStaticMarkup(<ConceptFigure id={id} index={index} description={description} />);
        expect(svg).not.toMatch(/NaN|undefined|Infinity/);
        expect(svg).toContain('<title');
        expect(svg).toMatch(/<(path|line|rect|ellipse) /);
        return svg.slice(svg.indexOf('</title>'));
      });
      expect(new Set(figures).size, id).toBe(3);
    }
  });

  it('先从面积理解 3，再开始消元', () => {
    const [area, calculation] = SECTION_MODULES['1.1'].slides;
    expect(area).toMatchObject({ stage: 'intuition', labId: 'area-proof' });
    expect(calculation).toMatchObject({ stage: 'intuition', labId: 'elimination' });
  });
});
