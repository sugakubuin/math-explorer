import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RepresentationBySigma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">有理関数は、零点と極を指定すれば因数の積で書けます。楕円関数でも、<InlineMath math="\sigma" /> を因数として同じことができます。ただし、零点と極の位置には第4定理の条件がつきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">これまでの表示定理は、<InlineMath math="\wp" /> と <InlineMath math="\wp'" /> を使うものでした。零点や極の位置がわかっている場合には、別の形の表示が便利です。位置の情報がそのまま式に現れるからです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">積による表示</h2>

            <ContentBox type="theorem" title={<span>Theorem 4.4-1 (<InlineMath math="\sigma" /> による表示)</span>}>
                <p><InlineMath math="a_1, \ldots, a_n" /> と <InlineMath math="b_1, \ldots, b_n" /> が <InlineMath math="\displaystyle \sum a_k = \sum b_k" /> を満たすとき、次の関数は楕円関数である。</p>
                <BlockMath math="f(z) = c\prod_{k=1}^n\frac{\sigma(z - a_k)}{\sigma(z - b_k)}" />
                <p>逆に、<InlineMath math="0" /> でない任意の楕円関数はこの形に書ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.3-2 より、<InlineMath math="z" /> を <InlineMath math="z + \omega_j" /> にすると各分数は <InlineMath math="e^{\eta_j(b_k - a_k)}" /> 倍になる（符号と他の因子は打ち消し合う）。積は <InlineMath math="\displaystyle e^{\eta_j\sum(b_k - a_k)} = 1" /> 倍なので、<InlineMath math="f" /> は楕円関数である。</p>
                <p>逆に、楕円関数の零点を <InlineMath math="a_k" />、極を <InlineMath math="b_k" /> とする。Theorem 2.4-4 より <InlineMath math="\displaystyle \sum a_k - \sum b_k \in \Lambda" /> なので、代表元を1つずらして和を一致させられる。上の積と元の関数の比は零点も極もないので、定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">とくに、第4定理の逆が成り立ちます。</p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (存在定理)">
                <p><InlineMath math="\mathbb{C}/\Lambda" /> の点の組 <InlineMath math="a_1, \ldots, a_n" /> と <InlineMath math="b_1, \ldots, b_n" />（<InlineMath math="\{a_k\} \cap \{b_k\} = \emptyset" />）を零点と極にもつ楕円関数が存在することは、次の条件と同値である。</p>
                <BlockMath math="\sum_{k=1}^na_k \equiv \sum_{k=1}^nb_k \pmod{\Lambda}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は Theorem 2.4-4 である。十分性は、代表元を選んで <InlineMath math="\displaystyle \sum a_k = \sum b_k" /> とし、Theorem 4.4-1 の積を作ればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">条件を満たす零点と極の組には、必ず対応する関数があります。第4定理が必要条件だけでなく十分条件でもあることがわかりました。</p>

            <p className="leading-relaxed">最も簡単な場合を、具体的に作ってみます。</p>

            <ContentBox type="example" title="Example 4.4-1 (位数2の関数)">
                <p><InlineMath math="c \notin \Lambda" /> に対し、<InlineMath math="\sigma(z - c)\sigma(z + c)/\sigma(z)^2" /> は、<InlineMath math="\pm c" /> に零点、<InlineMath math="0" /> に2位の極をもつ楕円関数である。和の条件は <InlineMath math="c + (-c) = 0 + 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">積による表示は、恒等式を作る道具としても強力です。同じ零点と極をもつ関数を2通りに書くと、定数倍を除いて一致するからです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">加法公式</h2>
            <p className="leading-relaxed">この例を <InlineMath math="\wp" /> と比べると、基本的な恒等式が得られます。</p>

            <ContentBox type="theorem" title={<span>Theorem 4.4-2 (<InlineMath math="\wp" /> の差の公式)</span>}>
                <p><InlineMath math="u, v \notin \Lambda" /> に対して次が成り立つ。</p>
                <BlockMath math="\wp(u) - \wp(v) = -\frac{\sigma(u + v)\,\sigma(u - v)}{\sigma(u)^2\,\sigma(v)^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u" /> の関数として、左辺は <InlineMath math="\pm v" /> に零点、<InlineMath math="0" /> に2位の極をもつ。右辺も同じ零点と極をもつので、比は定数である。<InlineMath math="u \to 0" /> とすると左辺は <InlineMath math="u^{-2}" />、右辺は <InlineMath math="-\sigma(v)\sigma(-v)/(u^2\sigma(v)^2) = u^{-2}" /> の程度なので、定数は <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">対数微分をとると、<InlineMath math="\zeta" /> の加法公式になります。</p>

            <ContentBox type="corollary" title={<span>Corollary 4.4-2 (<InlineMath math="\zeta" /> の加法公式)</span>}>
                <p>次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \zeta(u + v) &= \zeta(u) + \zeta(v) \\ &\quad + \frac12\,\frac{\wp'(u) - \wp'(v)}{\wp(u) - \wp(v)} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.4-2 の対数を <InlineMath math="u" /> で微分すると</p>
                <BlockMath math="\frac{\wp'(u)}{\wp(u) - \wp(v)} = \zeta(u+v) + \zeta(u-v) - 2\zeta(u)" />
                <p>である。<InlineMath math="v" /> で微分した式と足し合わせると、<InlineMath math="\zeta(u - v)" /> の項が消えて結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">加法公式が、解析的な議論だけから導けました。同じ公式が曲線の上の直線という図形から得られることは、次章の見どころの1つです。</p>

            <p className="leading-relaxed">この式をさらに微分すると <InlineMath math="\wp" /> の加法公式になります。5.3節では、幾何学的な方法で同じ公式を導きます。</p>

            <ContentBox type="example" title="Example 4.4-2 (2倍公式)">
                <p>Corollary 4.4-2 で <InlineMath math="v \to u" /> とすると、右辺の分数は <InlineMath math="\wp''(u)/\wp'(u)" /> に収束する。</p>
                <BlockMath math="\zeta(2u) = 2\zeta(u) + \frac{\wp''(u)}{2\,\wp'(u)}" />
            </ContentBox>
            <p className="leading-relaxed">加法公式や2倍公式は、点の座標どうしの代数的な関係を与えます。関数の値だけを使って、和や2倍の点の値が計算できるのです。この性質が、次章で楕円曲線の点の群構造として現れます。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="3つの表示の使い分け">
                <p>楕円関数の表し方は、これで3通りになりました。<InlineMath math="\wp" /> と <InlineMath math="\wp'" /> の有理式（3.6節）は代数的な計算に、<InlineMath math="\zeta" /> と導関数の和（4.1節）は積分に、<InlineMath math="\sigma" /> の積は零点と極の指定に向いています。有理関数の多項式の比、部分分数分解、因数分解にそれぞれ対応します。</p>
            </ContentBox>
            <p className="leading-relaxed">楕円関数は、目的に応じて、有理式、部分分数、積という3つの形に表せます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>和の条件を満たす零点と極は、<InlineMath math="\sigma" /> の積で実現できる（Theorem 4.4-1、Corollary 4.4-1）。</li>
                    <li><InlineMath math="\wp(u) - \wp(v)" /> は <InlineMath math="\sigma" /> の積で書ける（Theorem 4.4-2）。</li>
                    <li>その対数微分から <InlineMath math="\zeta" /> の加法公式が得られる（Corollary 4.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
