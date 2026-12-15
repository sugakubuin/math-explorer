import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EllipticDiscreteLogarithm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第1章では、有限体の乗法群で離散対数を考えました。離散対数の問題は、どんな可換群でも定式化できます。群が違えば、問題の難しさも変わります。楕円曲線の群では、有限体の場合に有効な速い方法が使えないと考えられていて、小さい鍵で高い安全性が得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">群上の離散対数</h2>

            <p className="leading-relaxed">加法で書く群では、冪の代わりに整数倍を使います。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (楕円曲線の離散対数問題)">
                <p><InlineMath math="E" /> を有限体上の楕円曲線、<InlineMath math="P" /> を位数 <InlineMath math="n" /> の点とする。<InlineMath math="P" /> の生成する群の点 <InlineMath math="Q" /> に対し、<InlineMath math="Q = kP" /> となる <InlineMath math="k" />（法 <InlineMath math="n" />）を求める問題を、<b>楕円曲線離散対数問題</b>（elliptic curve discrete logarithm problem、ECDLP）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (法5の曲線の倍点)">
                <p><InlineMath math="\mathbb{F}_5" /> の <InlineMath math="y^2 = x^3 + x + 1" /> で <InlineMath math="P = (0, 1)" /> とする。<InlineMath math="P, 2P, \ldots, 8P" /> は順に</p>
                <BlockMath math="\begin{aligned} &(0,1), (4,2), (2,1), (3,4), \\ &(3,1), (2,4), (4,3), (0,4) \end{aligned}" />
                <p className="mt-2">で、<InlineMath math="9P = O" /> である。よって <InlineMath math="Q = (2, 4)" /> の離散対数は <InlineMath math="6" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">第1章のベビーステップ・ジャイアントステップ法は、どの群にも使え、<InlineMath math="\sqrt{n}" /> に比例する手間で解けます。群の位数が合成数なら、問題はさらに小さく分けられます。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (位数の分解による帰着)">
                <p>位数 <InlineMath math="\displaystyle n = \prod_i q_i^{e_i}" /> の点 <InlineMath math="P" /> について、<InlineMath math="Q = kP" /> の解は、位数 <InlineMath math="q_i^{e_i}" /> の部分群での離散対数を解き、中国剰余定理で合わせて得られる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n_i = n/q_i^{e_i}" /> とする。<InlineMath math="n_i P" /> の位数は <InlineMath math="q_i^{e_i}" /> で、<InlineMath math="n_i Q = k (n_i P)" /> だから、この部分群の離散対数 <InlineMath math="k_i" /> は <InlineMath math="k" /> の法 <InlineMath math="q_i^{e_i}" /> の値である。<InlineMath math="q_i^{e_i}" /> は互いに素だから、Theorem 1.1-1 により <InlineMath math="k" /> が法 <InlineMath math="n" /> で定まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">倍点の列は、第1章の指数表にあたるものです。曲線の点には、剰余類のような大小や自然な順序がないので、列は一見無秩序に並びます。この見た目の不規則さが、離散対数を難しくしています。位数が合成数の場合には、帰着の方法があります。</p>

            <ContentBox type="example" title="Example 5.3-2 (法11の乗法群での帰着)">
                <p><InlineMath math="\mathbb{F}_{11}^{\times}" /> で <InlineMath math="2^k = 7" /> を解く。<InlineMath math="n = 10" /> で、5倍の冪から <InlineMath math="(2^5)^k = 7^5" />、すなわち <InlineMath math="(-1)^k = -1" /> より <InlineMath math="k" /> は奇数である。2倍の冪から <InlineMath math="4^k = 5" /> より <InlineMath math="k \equiv 2 \pmod 5" /> である。合わせて <InlineMath math="k = 7" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この帰着のため、暗号で使う点の位数は、大きい素数を含むように選びます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限体の離散対数との比較</h2>

            <p className="leading-relaxed">有限体の乗法群には、小さい素因数だけをもつ整数という構造があり、指数計算法という速い方法が使えます。楕円曲線の点には、そのような「小さい点」の概念がないため、一般の曲線ではこの方法が使えません。</p>

            <ContentBox type="proposition" title="Proposition 5.3-2 (衝突による解法)">
                <p>位数 <InlineMath math="n" /> の群で <InlineMath math="Q = kP" /> とする。<InlineMath math="sP + tQ = s'P + t'Q" /> で <InlineMath math="\gcd(t - t', n) = 1" /> ならば、次が成り立つ。</p>
                <BlockMath math="k \equiv (s' - s)(t - t')^{-1} \pmod n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>移項すると <InlineMath math="(s - s') P + (t - t') k P = O" /> である。<InlineMath math="P" /> の位数は <InlineMath math="n" /> だから <InlineMath math="s - s' + (t - t') k \equiv 0 \pmod n" /> となる。<InlineMath math="t - t'" /> は法 <InlineMath math="n" /> で可逆である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分解して解けるのは、群の位数の素因数が小さいときに特に効果的です。それぞれの小さい群での計算は短時間で済むからです。小さい例で手順を追います。</p>

            <ContentBox type="example" title="Example 5.3-3 (衝突の例)">
                <p>上の曲線で <InlineMath math="Q = 7P = (4, 3)" /> とする。<InlineMath math="2P + Q = 9P = O = 0P + 0Q" /> なので、<InlineMath math="s = 2" />、<InlineMath math="t = 1" />、<InlineMath math="s' = t' = 0" /> であり、<InlineMath math="k \equiv -2 \equiv 7 \pmod 9" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">衝突を、反復列を使って少ない記憶で見つけるのが、離散対数版の rho 法です。手間は <InlineMath math="\sqrt{n}" /> 程度で、一般の曲線に対して知られる最良の方法はこの程度です。</p>

            <p className="leading-relaxed">楕円曲線の群がもつ、単純な構造の欠如が、安全性の源になっています。点の座標には、素数のような基本的な部品がありません。そのため、大きな点を小さな点の組に分解して情報を集める、という指数計算法の発想が使えないのです。</p>

            <ContentBox type="remark" title="鍵の長さ">
                <p>同程度の安全性を得るのに、RSAでは3072ビット程度の法が必要ですが、楕円曲線では256ビット程度で足りると考えられています。ただし、超特異曲線や、位数が体の大きさと一致する曲線などには特別な攻撃があるので、曲線は慎重に選ぶ必要があります。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ離散対数という問題でも、群の表し方によって難しさが大きく違うことを見ました。次の節では、この違いを利用した暗号を紹介します。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>楕円曲線離散対数問題は、<InlineMath math="Q = kP" /> の <InlineMath math="k" /> を求める問題である。</li>
                    <li>位数が合成数なら、素数冪の部分群の問題に分けられる。</li>
                    <li>一般の曲線では、<InlineMath math="\sqrt{n}" /> 程度の方法が最良と考えられている。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
