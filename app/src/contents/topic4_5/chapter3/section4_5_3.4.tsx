import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_4_1 } from '../figures/Figures';

export default function IndicatorFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">値 <InlineMath math="+\infty" /> を使う最大の利点は、制約を目的関数に組み込めることです。集合そのものが関数になり、集合の理論と関数の理論が1つになります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">制約条件は、許される点と許されない点を区別するものです。許されない点の値を無限大にすれば、最小化の際に自然に避けられます。この発想で、条件を関数に変換します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">指示関数</h2>

            <ContentBox type="definition" title="Definition 3.4-1 (指示関数)">
                <p>集合 <InlineMath math="C \subset \mathbb{R}^n" /> に対し、<InlineMath math="x \in C" /> で <InlineMath math="0" />、<InlineMath math="x \notin C" /> で <InlineMath math="+\infty" /> となる関数を <InlineMath math="C" /> の<b>指示関数（indicator function）</b>といい、<InlineMath math="\delta_C" /> と書く。<InlineMath math="\iota_C" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (区間の指示関数)">
                <p><InlineMath math="C = [0,1]" /> では、<InlineMath math="\delta_C" /> は区間の上で <InlineMath math="0" />、外で <InlineMath math="+\infty" /> である。そのエピグラフは <InlineMath math="[0,1]\times[0,\infty)" /> という半帯である。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>区間の指示関数とそのエピグラフ。</>}>
                <Fig3_4_1 />
            </Figure>
            <p className="leading-relaxed">測度論の特性関数 <InlineMath math="1_C" /> とは値の取り方が違うことに注意します。指示関数の性質は、集合の性質をそのまま反映します。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (指示関数の性質)">
                <p>(1) <InlineMath math="\delta_C" /> が凸であることは <InlineMath math="C" /> が凸であることと同値である。</p>
                <p>(2) <InlineMath math="\delta_C" /> が下半連続であることは <InlineMath math="C" /> が閉であることと同値である。</p>
                <p>(3) <InlineMath math="\delta_{C \cap D} = \delta_C + \delta_D" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{epi}\,\delta_C = C \times [0,\infty)" /> なので、(1) と、Theorem 3.2-2 を使った (2) が従う。(3) は、両辺が <InlineMath math="C \cap D" /> で <InlineMath math="0" />、外で <InlineMath math="+\infty" /> となることからわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">とくに <InlineMath math="C" /> が空でない閉凸集合ならば、<InlineMath math="\delta_C \in \Gamma_0(\mathbb{R}^n)" /> です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">指示関数は値が2種類しかないので単純ですが、凸解析では集合そのものを代表する重要な関数です。集合についての定理の多くは、指示関数に関する定理として書き直せます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">制約の表現</h2>
            <p className="leading-relaxed">制約つきの最小化問題は、指示関数を足すと制約なしの問題になります。</p>

            <ContentBox type="proposition" title="Proposition 3.4-2 (制約の吸収)">
                <p><InlineMath math="C \cap \mathrm{dom}\,f \ne \emptyset" /> とする。<InlineMath math="C" /> 上で <InlineMath math="f" /> を最小化する問題と、<InlineMath math="\mathbb{R}^n" /> 全体で <InlineMath math="f + \delta_C" /> を最小化する問題は、最適値と最適解の集合が一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \notin C" /> では <InlineMath math="(f + \delta_C)(x) = +\infty" /> で、<InlineMath math="C \cap \mathrm{dom}\,f" /> の点での値より大きい。<InlineMath math="x \in C" /> では値は <InlineMath math="f(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">典型的な制約つき問題をこの形に書き直します。</p>

            <ContentBox type="example" title="Example 3.4-2 (非負制約つきの最小2乗)">
                <p><InlineMath math="x \ge 0" /> のもとで <InlineMath math="\|Ax - b\|^2" /> を最小にする問題は、<InlineMath math="\mathbb{R}^n" /> 上で <InlineMath math="\|Ax - b\|^2 + \delta_{\mathbb{R}^n_+}(x)" /> を最小にする問題である。後者は2つの凸関数の和の形で、Chapter 8 の分割法がそのまま使える。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">制約を目的関数に入れると、問題は見かけ上は無制約になります。難しさが消えるわけではありませんが、和の形の問題として統一的に扱えるので、理論とアルゴリズムの見通しがよくなります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">支持関数との関係</h2>
            <p className="leading-relaxed">第2章の支持関数は、指示関数からある操作で得られます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-3 (指示関数と支持関数)">
                <p>空でない集合 <InlineMath math="C" /> に対し、次が成り立つ。</p>
                <BlockMath math="\sigma_C(y) = \sup_{x\in\mathbb{R}^n}\bigl(\langle y, x\rangle - \delta_C(x)\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \notin C" /> では括弧内は <InlineMath math="-\infty" /> なので、上限には寄与しない。<InlineMath math="x \in C" /> では括弧内は <InlineMath math="\langle y, x\rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">右辺の「1次関数との差の上限」をとる操作は、<b>共役（conjugate）</b>と呼ばれ、Chapter 5 で一般の関数に対して調べます。この命題は、支持関数が指示関数の共役であることを述べています。</p>

            <ContentBox type="remark" title="障壁関数と罰金関数">
                <p>指示関数は不連続なので、数値計算ではそのまま微分できません。境界に近づくと発散する対数関数で近似するのが内点法の考え方です。逆に、外側で緩やかに増える関数で近似するのが罰金法です。</p>
            </ContentBox>
            <p className="leading-relaxed">集合を関数で表す方法と、関数を集合で表すエピグラフの方法がそろいました。次節では、凸関数がもつ連続性と微分可能性を調べます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指示関数は、集合の上で <InlineMath math="0" />、外で <InlineMath math="+\infty" /> の関数である（Definition 3.4-1）。</li>
                    <li>凸性と閉性は、集合の凸性と閉性に対応する（Proposition 3.4-1）。</li>
                    <li>制約つき問題は、指示関数を加えて制約なし問題になる（Proposition 3.4-2）。</li>
                    <li>支持関数は指示関数の共役である（Proposition 3.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
