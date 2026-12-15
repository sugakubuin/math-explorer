import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41821 } from '../figures/Figures';

export default function FisherTippettGnedenko() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">最大値の極限はどのような形をもつでしょうか。手がかりは、<InlineMath math="nt" /> 個の最大値を、<InlineMath math="n" /> 個ずつの <InlineMath math="t" /> 組の最大値の最大とみなせることです。極限の分布は、独立な複製の最大値をとっても形が変わらないはずです。</p>

            <p className="leading-relaxed">この自己相似性を式にすると、関数方程式になります。それを解くと、極限の型は3つに分類されます。この結果はフィッシャーとティペットが発見し、グネジェンコが厳密に証明しました。中心極限定理に対応する、極値理論の中心的な定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3つの分布</h2>

            <p className="leading-relaxed">まず、主役となる分布を定義します。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (3つの極値分布)">
                <p><InlineMath math="\alpha > 0" /> とする。次の分布関数を、それぞれ<b>グンベル分布</b>（Gumbel distribution）、<b>フレシェ分布</b>（Fréchet distribution）、<b>ワイブル分布</b>（Weibull distribution、逆ワイブル分布）という。</p>
                <BlockMath math="\begin{aligned} \Lambda(x) &= \exp(-e^{-x}) && (x \in \mathbb{R}), \\ \Phi_{\alpha}(x) &= \exp(-x^{-\alpha}) && (x > 0), \\ \Psi_{\alpha}(x) &= \exp(-(-x)^{\alpha}) && (x \leq 0) \end{aligned}" />
                <p className="mt-2"><InlineMath math="x \leq 0" /> で <InlineMath math="\Phi_{\alpha}(x) = 0" />、<InlineMath math="x > 0" /> で <InlineMath math="\Psi_{\alpha}(x) = 1" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (自己相似性の確認)">
                <p><InlineMath math="n" /> 乗を計算すると <InlineMath math="\Lambda(x + \log n)^n = \Lambda(x)" />、<InlineMath math="\Phi_{\alpha}(n^{1/\alpha} x)^n = \Phi_{\alpha}(x)" />、<InlineMath math="\Psi_{\alpha}(n^{-1/\alpha} x)^n = \Psi_{\alpha}(x)" /> である。よってどの分布も、自分自身の吸引域に属する。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>3つの極値分布の密度。裾の重さと、値の範囲の上限が異なる。</>}>
                <Fig41821 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極限の関数方程式</h2>

            <p className="leading-relaxed">任意の極値分布は、すべての <InlineMath math="t > 0" /> について、累乗と一次変換が釣り合う性質をもちます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (最大値安定性)">
                <p><InlineMath math="F \in D(G)" /> で、正規化定数が <InlineMath math="a_n" />、<InlineMath math="b_n" /> とする。このとき任意の <InlineMath math="t > 0" /> で、次の極限が存在する。</p>
                <BlockMath math="a(t) = \lim_n \frac{a_{[nt]}}{a_n}, \qquad b(t) = \lim_n \frac{b_{[nt]} - b_n}{a_n}" />
                <p className="mt-2">さらに <InlineMath math="G(a(t) x + b(t))^t = G(x)" /> が成り立つ。<InlineMath math="[nt]" /> は <InlineMath math="nt" /> の整数部分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F^{[nt]}(a_{[nt]} x + b_{[nt]}) \to G(x)" /> である。一方、<InlineMath math="F^{[nt]}(a_n x + b_n)" /> は <InlineMath math="(F^n(a_n x + b_n))^{[nt]/n}" /> に等しく、<InlineMath math="G(x)^t" /> に収束する。Theorem 6.1-2 より極限 <InlineMath math="a(t)" />、<InlineMath math="b(t)" /> があり、<InlineMath math="G(x) = G(a(t) x + b(t))^t" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="a(t)" />、<InlineMath math="b(t)" /> は関数の列の極限なので可測です。これを使って関数方程式を解きます。</p>

            <ContentBox type="lemma" title="Lemma 6.2-1 (可測な加法的関数)">
                <p>ルベーグ可測な <InlineMath math="h : \mathbb{R} \to \mathbb{R}" /> が <InlineMath math="h(x+y) = h(x) + h(y)" /> を満たすならば、<InlineMath math="h(x) = h(1) x" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ある <InlineMath math="M" /> で <InlineMath math="E = \{ |h| \leq M \}" /> は正の測度をもつ。ルベーグの密度定理より、<InlineMath math="E - E" /> は原点を中心とする区間を含む。その区間で <InlineMath math="|h| \leq 2M" /> である。加法性より <InlineMath math="h(x/k) = h(x)/k" /> だから、<InlineMath math="h" /> は原点で連続となり、したがって至るところ連続である。有理数で <InlineMath math="h(q) = h(1) q" /> なので結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の式が実際にどのような形になるかを、指数分布で確認します。</p>

            <ContentBox type="example" title="Example 6.2-2 (仮定の確認)">
                <p>指数分布では <InlineMath math="a_n = 1" />、<InlineMath math="b_n = \log n" /> だから、<InlineMath math="a(t) = 1" />、<InlineMath math="b(t) = \log t" /> である。<InlineMath math="b(st) = b(s) + b(t)" /> が成り立ち、<InlineMath math="h(u) = b(e^u) = u" /> は加法的な1次関数である。</p>
            </ContentBox>

            <p className="leading-relaxed">関数方程式の解き方がそろったので、主定理を証明します。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (フィッシャー＝ティペット＝グネジェンコの定理)">
                <p><InlineMath math="F \in D(G)" /> ならば、<InlineMath math="G" /> はグンベル分布、フレシェ分布、ワイブル分布のいずれかと同じ型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G^{st}" /> を2通りに表すと、型収束定理の一意性より次が成り立つ。</p>
                <BlockMath math="a(st) = a(s) a(t), \qquad b(st) = a(t) b(s) + b(t)" />
                <p className="mt-2">Lemma 6.2-1 を <InlineMath math="\log a(e^u)" /> に使うと <InlineMath math="a(t) = t^{\theta}" /> となる。</p>
                <p className="mt-2"><InlineMath math="\theta = 0" /> のとき、<InlineMath math="b(st) = b(s) + b(t)" /> より <InlineMath math="b(t) = c \log t" /> で、<InlineMath math="G(x + c \log t) = G(x)^{1/t}" /> である。<InlineMath math="G" /> は退化しないので <InlineMath math="c \neq 0" />、単調性より <InlineMath math="c > 0" /> である。<InlineMath math="0 < G < 1" /> となる点から出発してすべての点に移れるので、<InlineMath math="\kappa = -\log G(0) > 0" /> として <InlineMath math="G(y) = \exp(-\kappa e^{-y/c})" /> となる。グンベル型である。</p>
                <p className="mt-2"><InlineMath math="\theta \neq 0" /> のとき、<InlineMath math="s" /> と <InlineMath math="t" /> の対称性より <InlineMath math="b(t) = c (1 - t^{\theta})" /> となる。<InlineMath math="H(y) = G(y + c)" /> とおくと <InlineMath math="H(t^{\theta} y) = H(y)^{1/t}" /> である。<InlineMath math="y = 0" /> より <InlineMath math="H(0)" /> は <InlineMath math="0" /> か <InlineMath math="1" /> である。<InlineMath math="\theta > 0" /> では単調性より <InlineMath math="H(0) = 0" /> で、<InlineMath math="y = 1" /> から <InlineMath math="H(y) = \exp(-\kappa y^{-1/\theta})" />（<InlineMath math="y > 0" />）となる。フレシェ型である。<InlineMath math="\theta < 0" /> では <InlineMath math="H(0) = 1" /> で、<InlineMath math="y = -1" /> から <InlineMath math="H(y) = \exp(-\kappa (-y)^{-1/\theta})" />（<InlineMath math="y < 0" />）となる。ワイブル型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の型が分布の裾から決まる様子を、重い裾の分布で見ます。</p>

            <ContentBox type="example" title="Example 6.2-3 (コーシー分布の最大値)">
                <p>標準コーシー分布では <InlineMath math="1 - F(x) \approx 1/(\pi x)" /> である。<InlineMath math="a_n = n/\pi" /> とすると、<InlineMath math="x > 0" /> で <InlineMath math="n (1 - F(a_n x)) \to 1/x" /> となる。よって <InlineMath math="M_n \pi / n" /> の極限はフレシェ分布 <InlineMath math="\Phi_1" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般化極値分布</h2>

            <p className="leading-relaxed">3つの型は、1つのパラメータでまとめて書けます。</p>

            <ContentBox type="definition" title="Definition 6.2-2 (一般化極値分布)">
                <p>実数 <InlineMath math="\xi" /> に対して、<InlineMath math="1 + \xi x > 0" /> で定まる次の分布関数を<b>一般化極値分布</b>（generalized extreme value distribution、GEV 分布）という。</p>
                <BlockMath math="G_{\xi}(x) = \exp\big( -(1 + \xi x)^{-1/\xi} \big)" />
                <p className="mt-2"><InlineMath math="\xi = 0" /> のときは <InlineMath math="\exp(-e^{-x})" /> と定める。<InlineMath math="\xi" /> を<b>形状パラメータ</b>（shape parameter、極値指数）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-4 (3つの型との対応)">
                <p><InlineMath math="\xi > 0" /> では <InlineMath math="G_{\xi}(x) = \Phi_{1/\xi}(1 + \xi x)" /> でフレシェ型、<InlineMath math="\xi < 0" /> では <InlineMath math="G_{\xi}(x) = \Psi_{-1/\xi}(-(1 + \xi x))" /> でワイブル型、<InlineMath math="\xi = 0" /> はグンベル型である。<InlineMath math="\xi \to 0" /> で <InlineMath math="(1 + \xi x)^{-1/\xi} \to e^{-x}" /> となり、連続につながる。</p>
            </ContentBox>

            <p className="leading-relaxed">和の極限との類似と違いを述べます。</p>

            <ContentBox type="remark" title="和との比較">
                <p>独立な和の極限である安定分布は、指数という連続なパラメータをもちました。最大値の場合も、形状パラメータ <InlineMath math="\xi" /> で連続に変化する1つの族になります。ただし、和の場合と違い、<InlineMath math="\xi" /> の値に制限はありません。どの分布もこの族に属するわけではなく、幾何分布のように極限をもたない分布もあります。</p>
            </ContentBox>

            <p className="leading-relaxed">3つの型は、値の範囲で区別できます。グンベル型は両側に無限に広がり、フレシェ型は下に、ワイブル型は上に限られます。ただし、元の分布の値の範囲と極限の型は、単純には対応しません。正規分布のように値に上限がない分布も、指数分布と同じグンベル型になります。型を決めるのは、裾が減衰する速さです。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>極値分布は、累乗が一次変換になる最大値安定性をもつ。</li>
                    <li>型はグンベル、フレシェ、ワイブルの3つに限られる。</li>
                    <li>3つの型は、形状パラメータ <InlineMath math="\xi" /> の一般化極値分布にまとまる。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">どの分布がどの型の吸引域に属するかは、裾の振る舞いで決まります。次の節でその条件を述べます。</p>
        </section>
    );
}
