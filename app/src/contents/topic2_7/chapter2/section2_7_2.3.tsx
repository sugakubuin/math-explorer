import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExtendedEuclideanAlgorithm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §2.1 ではベズー係数を、互除法の式を逆にたどって求めました。この方法は手計算では有効ですが、すべての式を書き残してから戻る必要があります。本節では、互除法を進めながら同時にベズー係数を求める拡張ユークリッド法を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">拡張ユークリッド法</h2>

            <p>
                互除法の各余り <InlineMath math="r_k" /> は、<InlineMath math="a" /> と <InlineMath math="b" /> の整数係数の和で書けるはずです（Lemma 1.3-1 の証明を思い出してください）。そこで、余りと一緒にその係数も記録しながら計算を進めます。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 (拡張ユークリッド法)">
                <p><InlineMath math="a \geq b > 0" /> とし、<InlineMath math="r_0 = a" />、<InlineMath math="r_1 = b" /> から互除法（Theorem 1.3-2）を行い、商を <InlineMath math="q_1, q_2, \ldots" /> とする。すなわち <InlineMath math="r_{k+1} = r_{k-1} - q_k r_k" /> である。これと同じ漸化式で、数列 <InlineMath math="s_k, t_k" /> を</p>
                <BlockMath math="\begin{aligned} s_0 &= 1, & s_1 &= 0, & s_{k+1} &= s_{k-1} - q_k s_k, \\ t_0 &= 0, & t_1 &= 1, & t_{k+1} &= t_{k-1} - q_k t_k \end{aligned}" />
                <p className="mt-2">で定める。この計算手順を<b>拡張ユークリッド法（extended Euclidean algorithm）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (表形式の計算)">
                <p><InlineMath math="(a, b) = (99, 78)" /> に適用する。互除法は</p>
                <BlockMath math="\begin{aligned} 99 &= 78 \times 1 + 21, & 78 &= 21 \times 3 + 15, \\ 21 &= 15 \times 1 + 6, & 15 &= 6 \times 2 + 3, \\ 6 &= 3 \times 2 \end{aligned}" />
                <p className="mt-2">なので、商は <InlineMath math="q_1, \ldots, q_5 = 1, 3, 1, 2, 2" /> である。各行に <InlineMath math="(r_k, s_k, t_k)" /> を並べると次のようになる。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><InlineMath math="k = 0" />：<InlineMath math="(99, 1, 0)" /></li>
                    <li><InlineMath math="k = 1" />：<InlineMath math="(78, 0, 1)" /></li>
                    <li><InlineMath math="k = 2" />：<InlineMath math="(21, 1, -1)" />（<InlineMath math="q_1 = 1" />）</li>
                    <li><InlineMath math="k = 3" />：<InlineMath math="(15, -3, 4)" />（<InlineMath math="q_2 = 3" />）</li>
                    <li><InlineMath math="k = 4" />：<InlineMath math="(6, 4, -5)" />（<InlineMath math="q_3 = 1" />）</li>
                    <li><InlineMath math="k = 5" />：<InlineMath math="(3, -11, 14)" />（<InlineMath math="q_4 = 2" />）</li>
                </ul>
                <p className="mt-2">例えば <InlineMath math="k = 3" /> の行は <InlineMath math="s_3 = s_1 - 3s_2 = 0 - 3 = -3" />、<InlineMath math="t_3 = t_1 - 3t_2 = 1 + 3 = 4" /> と計算する。最後の <InlineMath math="0" /> でない余りは <InlineMath math="r_5 = 3" /> なので <InlineMath math="\gcd(99, 78) = 3" /> であり、同じ行から</p>
                <BlockMath math="99 \times (-11) + 78 \times 14 = -1089 + 1092 = 3" />
                <p className="mt-2">を得る。</p>

            </ContentBox>

            <p>
                表の各行は「前の2行から、商を使って引き算する」だけで計算できます。こうして得た係数が正しいことを証明します。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (拡張ユークリッド法の不変式)">
                <p>Definition 2.3-1 の数列について、すべての <InlineMath math="k" /> で</p>
                <BlockMath math="r_k = a s_k + b t_k" />
                <p className="mt-2">が成り立つ。特に、最後の <InlineMath math="0" /> でない余り <InlineMath math="r_n" /> について <InlineMath math="\gcd(a, b) = a s_n + b t_n" /> であり、<InlineMath math="(s_n, t_n)" /> はベズー係数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> についての帰納法で示す。<InlineMath math="k = 0" /> のとき <InlineMath math="a \cdot 1 + b \cdot 0 = a = r_0" />、<InlineMath math="k = 1" /> のとき <InlineMath math="a \cdot 0 + b \cdot 1 = b = r_1" /> である。</p>
                <p className="mt-2"><InlineMath math="k - 1" /> と <InlineMath math="k" /> で成り立つとすると</p>
                <BlockMath math="\begin{aligned} a s_{k+1} + b t_{k+1} &= a(s_{k-1} - q_k s_k) + b(t_{k-1} - q_k t_k) \\ &= (a s_{k-1} + b t_{k-1}) - q_k(a s_k + b t_k) \\ &= r_{k-1} - q_k r_k = r_{k+1} \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="k + 1" /> でも成り立つ。最後の主張は、Theorem 1.3-2 より <InlineMath math="r_n = \gcd(a, b)" /> であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                不変式は、計算の途中のどの行でも検算に使えます。
            </p>

            <ContentBox type="example" title="Example 2.3-2 (途中の行の検算)">
                <p>Example 2.3-1 の <InlineMath math="k = 3" /> の行 <InlineMath math="(15, -3, 4)" /> について</p>
                <BlockMath math="99 \times (-3) + 78 \times 4 = -297 + 312 = 15" />
                <p className="mt-2">であり、Proposition 2.3-1 のとおり <InlineMath math="r_3 = 15" /> と一致する。計算の途中でこの検算を行えば、誤りを早く見つけられる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">割った余りが1になる倍数の計算</h2>

            <p>
                拡張ユークリッド法の重要な応用は、「<InlineMath math="a" /> を何倍すれば <InlineMath math="m" /> で割った余りが <InlineMath math="1" /> になるか」という問題です。これは Chapter 4 で学ぶ合同式の逆元の計算そのものであり、Chapter 5 の RSA 暗号でも使います。
            </p>

            <ContentBox type="corollary" title="Corollary 2.3-1 (余りが1になる倍数)">
                <p><InlineMath math="m \geq 2" /> と、<InlineMath math="\gcd(a, m) = 1" /> をみたす整数 <InlineMath math="a" /> について、<InlineMath math="ax" /> を <InlineMath math="m" /> で割った余りが <InlineMath math="1" /> になる整数 <InlineMath math="x" /> が <InlineMath math="1 \leq x \leq m - 1" /> の範囲に存在する。そのような <InlineMath math="x" /> は、拡張ユークリッド法で得たベズー係数から求められる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ベズーの等式（Theorem 2.1-1）より <InlineMath math="as + mt = 1" /> となる整数 <InlineMath math="s, t" /> があり、これは拡張ユークリッド法で求められる（Proposition 2.3-1）。<InlineMath math="s" /> を <InlineMath math="m" /> で割った商を <InlineMath math="q" />、余りを <InlineMath math="x" /> とし、<InlineMath math="s = mq + x" />、<InlineMath math="0 \leq x < m" /> とする。すると</p>
                <BlockMath math="\begin{aligned} ax - 1 &= a(s - mq) - 1 \\ &= (as - 1) - amq = -mt - amq \\ &= m(-t - aq) \end{aligned}" />
                <p className="mt-2">なので <InlineMath math="ax = m(-t - aq) + 1" /> であり、<InlineMath math="m \geq 2" /> より <InlineMath math="0 \leq 1 < m" /> だから、除法の原理の一意性（Theorem 1.3-1）により <InlineMath math="ax" /> を <InlineMath math="m" /> で割った余りは <InlineMath math="1" /> である。<InlineMath math="x = 0" /> なら <InlineMath math="ax = 0" /> の余りは <InlineMath math="0" /> になるので、<InlineMath math="x \neq 0" />、すなわち <InlineMath math="1 \leq x \leq m - 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                小さな例で、手順を最後まで追ってみます。
            </p>

            <ContentBox type="example" title="Example 2.3-3 (余りが1になる倍数の計算)">
                <p><InlineMath math="a = 7" />、<InlineMath math="m = 15" /> とする。<InlineMath math="(15, 7)" /> に拡張ユークリッド法を適用すると、<InlineMath math="15 = 7 \times 2 + 1" />、<InlineMath math="7 = 1 \times 7" /> なので、行は</p>
                <BlockMath math="(15, 1, 0), \quad (7, 0, 1), \quad (1, 1, -2)" />
                <p className="mt-2">となり、<InlineMath math="15 \times 1 + 7 \times (-2) = 1" /> を得る。<InlineMath math="7" /> の係数 <InlineMath math="s = -2" /> を <InlineMath math="15" /> で割った余りは <InlineMath math="13" /> なので <InlineMath math="x = 13" /> である。実際</p>
                <BlockMath math="7 \times 13 = 91 = 15 \times 6 + 1" />
                <p className="mt-2">であり、余りは <InlineMath math="1" /> になっている。</p>

            </ContentBox>

            <p>
                この計算は、Chapter 4 以降で何度も登場します。
            </p>

            <ContentBox type="remark" title="拡張ユークリッド法の行き先">
                <p>Corollary 2.3-1 の <InlineMath math="x" /> は、Chapter 4 の言葉では「<InlineMath math="m" /> を法とする <InlineMath math="a" /> の逆元」と呼ばれます（Theorem 4.3-1）。合同式の割り算や1次合同方程式、中国剰余定理の計算は、すべてこの逆元の計算に帰着します。さらに §5.3 の RSA 暗号では、公開鍵 <InlineMath math="e" /> から秘密鍵 <InlineMath math="d" /> を作る計算がまさにこれです。ラメの定理（Theorem 1.4-1）により互除法は桁数に比例する回数で終わるので、数百桁の鍵でも一瞬で計算できます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「拡張ユークリッド法のアルゴリズム」の内容を、次にまとめます。続く §2.4 では「互いに素な整数の性質」に進みます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>拡張ユークリッド法は、互除法の商 <InlineMath math="q_k" /> を使って <InlineMath math="s_{k+1} = s_{k-1} - q_k s_k" />、<InlineMath math="t_{k+1} = t_{k-1} - q_k t_k" /> を同時に計算する手順である。</li>
                    <li>すべての行で <InlineMath math="r_k = a s_k + b t_k" /> が成り立ち、最後の <InlineMath math="0" /> でない余りの行がベズー係数を与える（Proposition 2.3-1）。</li>
                    <li><InlineMath math="\gcd(a, m) = 1" /> なら、<InlineMath math="ax" /> を <InlineMath math="m" /> で割った余りが <InlineMath math="1" /> になる <InlineMath math="x" /> が拡張ユークリッド法で求まる（Corollary 2.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
