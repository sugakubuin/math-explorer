import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CountabilityInMetricSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §2.6 では、第2可算公理（C2）を満たす空間が可分であり、リンデレーフ空間であることを示しました（Theorem 2.6-1）。一般の位相空間では、この逆は成り立ちません。
                本節では、距離空間ではこの3つの性質がすべて同値になることを示します。
                距離空間では「可算な情報で位相が決まる」かどうかを、可算な稠密部分集合が存在するかどうかだけで判定できるようになります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可分性・第2可算公理・リンデレーフ性の同値</h2>

            <p>
                距離空間では、開球 <InlineMath math="B(a; \varepsilon)" /> の中心と半径を可算個に制限しても、位相を表すのに十分です。この事実が、次の定理の証明の鍵です。
            </p>

            <ContentBox type="theorem" title="Theorem 9.4-1 (距離空間における可算性の同値条件)">
                <p>距離空間 <InlineMath math="(X, d)" /> について、次の3条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="X" /> は第2可算公理を満たす。</p>
                <p className="mt-2">(2) <InlineMath math="X" /> は可分である。</p>
                <p className="mt-2">(3) <InlineMath math="X" /> はリンデレーフ空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Longrightarrow" /> (2)、(1) <InlineMath math="\Longrightarrow" /> (3) は、一般の位相空間で成り立つ（Theorem 2.6-1）。</p>
                <p className="mt-2">(2) <InlineMath math="\Longrightarrow" /> (1)：<InlineMath math="D" /> を可算な稠密部分集合とし、</p>
                <BlockMath math="\mathcal{B} = \{ B(a; 1/n) \mid a \in D,\ n \geq 1 \}" />
                <p className="mt-2">とおく。<InlineMath math="\mathcal{B}" /> は可算である。<InlineMath math="U" /> を開集合、<InlineMath math="x \in U" /> とし、<InlineMath math="B(x; \varepsilon) \subset U" /> となる <InlineMath math="\varepsilon > 0" /> と、<InlineMath math="2/n < \varepsilon" /> となる <InlineMath math="n" /> をとる。<InlineMath math="D" /> は稠密であるから、<InlineMath math="a \in D \cap B(x; 1/n)" /> がある。このとき <InlineMath math="x \in B(a; 1/n)" /> であり、<InlineMath math="y \in B(a; 1/n)" /> ならば</p>
                <BlockMath math="d(x, y) \le d(x, a) + d(a, y) < \frac{2}{n} < \varepsilon" />
                <p className="mt-2">であるから、<InlineMath math="x \in B(a; 1/n) \subset B(x; \varepsilon) \subset U" /> である。よって <InlineMath math="\mathcal{B}" /> は可算開基である。</p>
                <p className="mt-2">(3) <InlineMath math="\Longrightarrow" /> (2)：各 <InlineMath math="n \geq 1" /> について、開被覆 <InlineMath math="\{ B(x; 1/n) \}_{x \in X}" /> は可算部分被覆 <InlineMath math="\{ B(c; 1/n) \}_{c \in C_n}" />（<InlineMath math="C_n" /> は可算集合）をもつ。<InlineMath math="\displaystyle D = \bigcup_n C_n" /> は可算である。任意の <InlineMath math="x \in X" /> と <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="1/n < \varepsilon" /> となる <InlineMath math="n" /> をとると、<InlineMath math="x \in B(c; 1/n)" /> となる <InlineMath math="c \in C_n" /> があり、<InlineMath math="d(x, c) < \varepsilon" /> である。よって <InlineMath math="B(x; \varepsilon) \cap D \neq \emptyset" /> であり、<InlineMath math="D" /> は稠密である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理を、ユークリッド空間と、可分でない距離空間に当てはめてみます。
            </p>

            <ContentBox type="example" title="Example 9.4-1 (ユークリッド空間)">
                <p><InlineMath math="\mathbb{R}^n" /> では、座標がすべて有理数の点全体 <InlineMath math="\mathbb{Q}^n" /> が可算な稠密部分集合である。Theorem 9.4-1 より、<InlineMath math="\mathbb{R}^n" /> は第2可算公理を満たし、リンデレーフ空間である。証明の (2) <InlineMath math="\Longrightarrow" /> (1) が与える開基は、中心が <InlineMath math="\mathbb{Q}^n" /> の点で半径が <InlineMath math="1/m" /> の開球全体であり、Example 1.3-5 の開基と同じ種類のものである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.4-2 (非可算な離散距離空間)">
                <p>非可算集合 <InlineMath math="X" /> に離散距離（<InlineMath math="x \neq y" /> のとき <InlineMath math="d(x, y) = 1" />）を入れる。<InlineMath math="B(x; 1/2) = \{x\}" /> であるから、各1点集合は開集合である。稠密部分集合 <InlineMath math="D" /> はすべての空でない開集合と交わるので、すべての <InlineMath math="\{x\}" /> と交わり、<InlineMath math="D = X" /> となる。よって <InlineMath math="X" /> は可分でない。Theorem 9.4-1 より、<InlineMath math="X" /> は第2可算公理を満たさず、リンデレーフ空間でもない。実際、開被覆 <InlineMath math="\{ \{x\} \}_{x \in X}" /> は可算部分被覆をもたないことが直接確かめられる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分空間の可分性</h2>

            <p>
                一般の位相空間では、可分性は部分空間に遺伝しません（Example 5.1-5）。しかし距離空間では、Theorem 9.4-1 によって可分性を第2可算公理に言い換えられるので、遺伝することが分かります。
            </p>

            <ContentBox type="corollary" title="Corollary 9.4-1 (可分距離空間の部分空間)">
                <p>可分な距離空間 <InlineMath math="X" /> の任意の部分空間 <InlineMath math="A" /> は可分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 9.4-1 より、<InlineMath math="X" /> は第2可算公理を満たす。第2可算公理は部分空間に遺伝するから（Proposition 5.1-5 (3)）、<InlineMath math="A" /> も第2可算公理を満たす。Theorem 2.6-1 より <InlineMath math="A" /> は可分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                系の主張を、可算な稠密部分集合を具体的に作って確かめます。
            </p>

            <ContentBox type="example" title="Example 9.4-3 (無理数全体の可分性)">
                <p>Corollary 9.4-1 より、<InlineMath math="\mathbb{R}" /> の部分空間 <InlineMath math="\mathbb{R} \setminus \mathbb{Q}" /> は可分である。実際、<InlineMath math="D = \{ q + \sqrt{2} \mid q \in \mathbb{Q} \}" /> は可算であり、<InlineMath math="q + \sqrt{2}" /> はすべて無理数である。無理数 <InlineMath math="x" /> と <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="|q - (x - \sqrt{2})| < \varepsilon" /> となる有理数 <InlineMath math="q" /> をとれば、<InlineMath math="|(q + \sqrt{2}) - x| < \varepsilon" /> である。よって <InlineMath math="D" /> は <InlineMath math="\mathbb{R} \setminus \mathbb{Q}" /> で稠密である。</p>
            </ContentBox>

            <p>
                距離空間であるという仮定がどこで効いているかを、距離空間でない例と比べておきます。
            </p>

            <ContentBox type="remark" title="距離という仮定の必要性">
                <p>
                    ゾルゲンフライ直線（Example 1.3-2 の位相）は、<InlineMath math="\mathbb{Q}" /> が稠密なので可分であり、リンデレーフ空間でもありますが、第2可算公理を満たしません（§2.6 備考）。Theorem 9.4-1 の対偶から、ゾルゲンフライ直線の位相は、どんな距離からも定まらないことが分かります。
                    このように、位相がある距離から定まるかどうか（距離化可能性）を判定する際にも、本節の結果が使われます。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「距離空間の可算性」の内容を、次にまとめます。次の第10章では「完備距離空間」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§9.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>距離空間では、第2可算公理・可分性・リンデレーフ性の3つが同値である。</li>
                    <li>可算な稠密部分集合 <InlineMath math="D" /> があれば、中心が <InlineMath math="D" /> の点で半径が <InlineMath math="1/n" /> の開球全体が可算開基になる。</li>
                    <li>可分な距離空間の部分空間は可分である。一般の位相空間では成り立たない。</li>
                    <li>可分かつリンデレーフだが第2可算でないゾルゲンフライ直線は、距離化可能でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
