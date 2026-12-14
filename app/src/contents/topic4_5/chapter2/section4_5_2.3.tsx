import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_3_2 } from '../figures/Figures';

export default function FarkasLemmaAndLPDuality() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">連立1次方程式に非負の解があるかどうかは、どう判定できるでしょうか。ファルカスの補題は、「解がある」か「解がないことの証拠がある」かの、ちょうど一方が成り立つことを示します。線形計画の双対定理は、ここから直ちに導けます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">解が存在することは、解を1つ示せば証明できます。難しいのは、解が存在しないことの証明です。ファルカスの補題は、そのための短い証拠が必ず存在することを保証します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">有限生成錐の閉性</h2>
            <p className="leading-relaxed">分離定理を使うには、集合が閉である必要があります。凸錐一般は閉とは限りませんが、有限生成なら閉です。</p>

            <ContentBox type="lemma" title="Lemma 2.3-1 (有限生成錐の閉性)">
                <p>有限生成錐 <InlineMath math="\mathrm{cone}\{a_1, \ldots, a_m\}" /> は閉集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.3-1 より、この錐は、1次独立な部分集合 <InlineMath math="J \subset \{a_i\}" /> の凸錐包の和集合で、そのような <InlineMath math="J" /> は有限個である。1次独立な <InlineMath math="J" /> では、<InlineMath math="\displaystyle \lambda \mapsto \sum_{j}\lambda_j a_j" /> は単射な線形写像で、<InlineMath math="\displaystyle \|\sum\lambda_j a_j\| \ge c\|\lambda\|" /> となる <InlineMath math="c > 0" /> がある。よって非負象限の像は閉である。閉集合の有限和は閉である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">閉であることの確認は、省略できない大切な段階です。閉でない錐では、錐の外の点が、いくらでも近くに錐の点をもつことがあり、そのような点は超平面で強く分離できません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ファルカスの補題</h2>
            <p className="leading-relaxed">行列 <InlineMath math="A" /> の列を <InlineMath math="a_1, \ldots, a_m" /> とすると、<InlineMath math="Ax = b" />、<InlineMath math="x \ge 0" /> が解けることは <InlineMath math="b \in \mathrm{cone}\{a_i\}" /> と同じです。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (ファルカスの補題)">
                <p><InlineMath math="A" /> を <InlineMath math="k \times m" /> 行列、<InlineMath math="b \in \mathbb{R}^k" /> とする。次の2つのうち、ちょうど一方が成り立つ。</p>
                <p>(1) <InlineMath math="Ax = b" />、<InlineMath math="x \ge 0" /> を満たす <InlineMath math="x" /> がある。</p>
                <p>(2) <InlineMath math="A^\top y \le 0" />、<InlineMath math="\langle b, y\rangle > 0" /> を満たす <InlineMath math="y" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>両方が成り立つとすると、<InlineMath math="\langle b, y\rangle = \langle x, A^\top y\rangle \le 0" /> となって矛盾する。(1) が成り立たないとする。<InlineMath math="K = \{Ax \mid x \ge 0\}" /> は Lemma 2.3-1 より閉凸錐で、<InlineMath math="b \notin K" /> である。Theorem 2.2-1 より、<InlineMath math="\displaystyle \sup_K\langle y, z\rangle < \langle y, b\rangle" /> となる <InlineMath math="y" /> がある。錐の上の上限が有限なので、上限は <InlineMath math="0" /> で、<InlineMath math="K" /> 上 <InlineMath math="\langle y, z\rangle \le 0" />、すなわち <InlineMath math="A^\top y \le 0" /> である。また <InlineMath math="\langle b, y\rangle > 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">解がない場合に、証拠がどのような形で現れるかを見ます。</p>

            <ContentBox type="example" title="Example 2.3-1 (解がない証拠)">
                <p><InlineMath math="x_1 + x_2 = -1" />、<InlineMath math="x \ge 0" /> は解をもたない。このとき <InlineMath math="y = -1" /> とすると、<InlineMath math="A^\top y = (-1,-1) \le 0" /> で <InlineMath math="by = 1 > 0" /> となる。(2) の <InlineMath math="y" /> は、方程式を何倍かして足すと矛盾が現れることを示している。</p>
            </ContentBox>
            <p className="leading-relaxed">極錐の言葉で述べると、次の対称な形になります。</p>

            <ContentBox type="corollary" title="Corollary 2.3-1 (多面錐の極)">
                <p><InlineMath math="a_1, \ldots, a_m \in \mathbb{R}^n" /> に対し <InlineMath math="L = \{x \mid \langle a_i, x\rangle \le 0\}" /> とすると、次が成り立つ。</p>
                <BlockMath math="L^\circ = \mathrm{cone}\{a_1, \ldots, a_m\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K = \mathrm{cone}\{a_i\}" /> とすると、Proposition 1.2-1 (4) より <InlineMath math="K^\circ = L" /> である。Theorem 2.2-3 と Lemma 2.3-1 より <InlineMath math="L^\circ = K^{\circ\circ} = K" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">幾何的には、ベクトル <InlineMath math="b" /> が生成元の作る錐の中にあるか、それとも超平面で錐から分けられるかの二者択一です。代数的な主張が、分離定理という図形の事実から得られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">線形計画の双対性</h2>
            <p className="leading-relaxed">線形の目的関数を、線形不等式の制約のもとで最大化する問題を<b>線形計画問題（linear programming problem、LP）</b>といいます。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (主問題と双対問題)">
                <p><InlineMath math="A" /> を <InlineMath math="m \times n" /> 行列、<InlineMath math="b \in \mathbb{R}^m" />、<InlineMath math="c \in \mathbb{R}^n" /> とする。次の問題を主問題という。</p>
                <BlockMath math="\max\ \langle c, x\rangle \quad (Ax \le b)" />
                <p>次の問題を、その<b>双対問題（dual problem）</b>という。</p>
                <BlockMath math="\min\ \langle b, y\rangle \quad (A^\top y = c,\ y \ge 0)" />
                <p>制約を満たす点を実行可能解という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (2変数の例)">
                <p><InlineMath math="x_1 \le 2" />、<InlineMath math="x_2 \le 3" />、<InlineMath math="x_1 + x_2 \le 4" /> のもとで <InlineMath math="x_1 + 2x_2" /> を最大化する。双対は <InlineMath math="2y_1 + 3y_2 + 4y_3" /> の最小化で、制約は <InlineMath math="y_1 + y_3 = 1" />、<InlineMath math="y_2 + y_3 = 2" />、<InlineMath math="y \ge 0" /> である。<InlineMath math="x = (1,3)" /> と <InlineMath math="y = (0,1,1)" /> は実行可能で、値はともに <InlineMath math="7" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>2 変数の線形計画の実行可能領域と最適解。</>}>
                <Fig2_3_2 />
            </Figure>
            <p className="leading-relaxed">双対問題の値は、主問題の値の上界になります。実行可能な <InlineMath math="x, y" /> に対し <InlineMath math="\langle c, x\rangle = \langle y, Ax\rangle \le \langle y, b\rangle" /> だからです。これを弱双対性といいます。実は、2つの最適値は一致します。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (線形計画の強双対定理)">
                <p>主問題が実行可能で、目的関数が上に有界ならば、双対問題は最適解をもち、2つの最適値は一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>主問題の上限を <InlineMath math="v" /> とする。弱双対性より、<InlineMath math="A^\top y = c" />、<InlineMath math="y \ge 0" />、<InlineMath math="\langle b, y\rangle \le v" /> を満たす <InlineMath math="y" /> を見つければよい。非負変数 <InlineMath math="s" /> を加えると、これは <InlineMath math="(y, s) \ge 0" /> の方程式系 <InlineMath math="A^\top y = c" />、<InlineMath math="\langle b, y\rangle + s = v" /> である。解がないとすると、Theorem 2.3-1 より、<InlineMath math="z \in \mathbb{R}^n" /> と <InlineMath math="\tau \ge 0" /> で</p>
                <BlockMath math="Az \le \tau b, \qquad \langle c, z\rangle > \tau v" />
                <p>となるものがある。<InlineMath math="\tau > 0" /> ならば <InlineMath math="z/\tau" /> は実行可能で値が <InlineMath math="v" /> を超える。<InlineMath math="\tau = 0" /> ならば、実行可能解 <InlineMath math="x_0" /> に対し <InlineMath math="x_0 + \lambda z" /> が実行可能で値はいくらでも大きくなる。どちらも矛盾である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="影の価格">
                <p>双対変数 <InlineMath math="y_i" /> は、制約の右辺 <InlineMath math="b_i" /> を1単位ゆるめたときの最適値の増分の見積りと解釈できます。経済学では<b>影の価格（shadow price）</b>と呼ばれます。この見方は、Chapter 6 で一般の凸問題に広がります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限生成錐は閉である（Lemma 2.3-1）。</li>
                    <li>非負解の存在と、解がない証拠の存在は、ちょうど一方が成り立つ（Theorem 2.3-1）。</li>
                    <li>線形不等式で定まる錐の極は、係数ベクトルの凸錐包である（Corollary 2.3-1）。</li>
                    <li>線形計画では、主問題と双対問題の最適値が一致する（Theorem 2.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
