import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PrimitiveFunctionsAndIntegration() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                実数の積分では、原始関数を用いれば <InlineMath math="\displaystyle \int_a^b f\,dx = F(b) - F(a)" /> と計算できました。複素積分でも同じことが成り立ちますが、複素関数がいつ原始関数をもつかは自明ではありません。本節では、原始関数をもつことと、積分が経路によらないこととが同値であることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">経路を指定して積分を定義しましたが、パラメータ表示に直して計算するのは手間がかかります。実数の場合の微分積分学の基本定理にあたるものがあれば、端点の値だけで計算できます。その前提となるのが原始関数の存在です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">原始関数と積分</h2>

            <p>
                まず原始関数を定義します。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 (原始関数)">
                <p>開集合 <InlineMath math="U" /> 上の連続関数 <InlineMath math="f" /> に対し、<InlineMath math="U" /> 上の正則関数 <InlineMath math="F" /> で <InlineMath math="F' = f" /> を満たすものを、<InlineMath math="f" /> の <InlineMath math="U" /> 上の<b>原始関数（primitive）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (原始関数の例)">
                <p>整数 <InlineMath math="n \neq -1" /> に対し、<InlineMath math="z^n" /> は <InlineMath math="z^{n+1}/(n + 1)" /> を原始関数にもつ（<InlineMath math="n \le -2" /> なら <InlineMath math="\mathbb{C} \setminus \{0\}" /> 上で）。<InlineMath math="a \neq 0" /> なら <InlineMath math="e^{az}" /> は <InlineMath math="e^{az}/a" /> を原始関数にもつ。<InlineMath math="1/z" /> は、Theorem 3.3-1 より <InlineMath math="\mathbb{C} \setminus (-\infty, 0]" /> 上で <InlineMath math="\mathrm{Log}\, z" /> を原始関数にもつ。</p>

            </ContentBox>

            <p>
                原始関数があれば、積分は端点での値の差になります。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (原始関数による積分)">
                <p><InlineMath math="f" /> が開集合 <InlineMath math="U" /> 上で原始関数 <InlineMath math="F" /> をもつとき、<InlineMath math="U" /> 内の曲線 <InlineMath math="\gamma" /> の始点を <InlineMath math="z_0" />、終点を <InlineMath math="z_1" /> とすると</p>
                <BlockMath math="\int_\gamma f(z)\,dz = F(z_1) - F(z_0)" />
                <p className="mt-2">が成り立つ。とくに、<InlineMath math="U" /> 内の任意の閉曲線 <InlineMath math="\gamma" /> に対して <InlineMath math="\displaystyle \oint_\gamma f\,dz = 0" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gamma : [a, b] \to U" /> が滑らかな場合を示せば、区分的に滑らかな場合は各部分の和をとると途中の値が打ち消し合って従う。<InlineMath math="t \in [a, b]" /> を固定し、<InlineMath math="F(w + k) = F(w) + F'(w)k + \varepsilon(k)k" />（<InlineMath math="\varepsilon(k) \to 0" />、<InlineMath math="\varepsilon(0) = 0" />）を <InlineMath math="w = \gamma(t)" />、<InlineMath math="k = \gamma(t + s) - \gamma(t)" /> に適用すると</p>
                <BlockMath math="\begin{aligned} \frac{F(\gamma(t + s)) - F(\gamma(t))}{s} &= \bigl(f(\gamma(t)) + \varepsilon(k)\bigr) \\ &\quad \times \frac{\gamma(t + s) - \gamma(t)}{s} \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="s \to 0" /> で <InlineMath math="k \to 0" /> なので、<InlineMath math="(F \circ \gamma)'(t) = f(\gamma(t))\gamma'(t)" /> である。この導関数は連続なので、実部と虚部に微分積分学の基本定理を適用して</p>
                <BlockMath math="\begin{aligned} \int_\gamma f\,dz &= \int_a^b (F \circ \gamma)'(t)\,dt \\ &= F(\gamma(b)) - F(\gamma(a)) \end{aligned}" />
                <p className="mt-2">を得る。閉曲線では <InlineMath math="\gamma(b) = \gamma(a)" /> なので <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の中身は、合成関数 <InlineMath math="F(\gamma(t))" /> を <InlineMath math="t" /> で微分して、実変数の基本定理を使うことです。結果は途中の経路に依存しないので、原始関数をもつ関数の積分は、端点だけで決まります。</p>

            <p>
                この定理を使えば、曲線の形をまったく調べずに積分が計算できます。
            </p>

            <ContentBox type="example" title="Example 4.2-2 (原始関数による計算)">
                <p><InlineMath math="0" /> から <InlineMath math="\pi i" /> への任意の曲線 <InlineMath math="\gamma" /> について <InlineMath math="\displaystyle \int_\gamma ze^z\,dz" /> を求める。<InlineMath math="F(z) = (z - 1)e^z" /> とおくと積の微分公式より <InlineMath math="F'(z) = e^z + (z - 1)e^z = ze^z" /> なので、<InlineMath math="F" /> は <InlineMath math="\mathbb{C}" /> 上の原始関数である。<InlineMath math="e^{\pi i} = -1" /> より</p>
                <BlockMath math="\begin{aligned} \int_\gamma ze^z\,dz &= F(\pi i) - F(0) \\ &= (\pi i - 1)(-1) - (-1) \\ &= 2 - \pi i \end{aligned}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                逆に、閉曲線上の積分が <InlineMath math="0" /> にならなければ、原始関数は存在しません。
            </p>

            <ContentBox type="remark" title={<span><InlineMath math="1/z" /> は原点のまわりで原始関数をもたない</span>}>
                <p><InlineMath math="1/z" /> が <InlineMath math="\mathbb{C} \setminus \{0\}" /> 上で原始関数 <InlineMath math="F" /> をもつとすると、Theorem 4.2-1 より単位円周上の積分は <InlineMath math="0" /> になるはずです。しかし Example 4.1-2 よりその値は <InlineMath math="2\pi i" /> です。したがって <InlineMath math="1/z" /> は <InlineMath math="\mathbb{C} \setminus \{0\}" /> 上で原始関数をもちません。<InlineMath math="\mathrm{Log}\, z" /> が負の実軸で連続にならないこと（§3.3）は、この事実の現れです。<InlineMath math="1/z" /> 自身は <InlineMath math="\mathbb{C} \setminus \{0\}" /> 上で正則なので、正則関数が常に原始関数をもつわけではありません。どのような領域なら原始関数が存在するかが、§4.3 と §4.4 の主題です。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">このように、原始関数の有無は、関数の式だけでなく定義域の形にも左右されます。どのような条件があれば存在が保証されるのかを、次に整理します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">経路独立性</h2>

            <p>
                原始関数が存在するための条件を、積分の言葉で特徴づけます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (原始関数の存在条件)">
                <p><InlineMath math="U" /> を領域とし、<InlineMath math="f" /> を <InlineMath math="U" /> 上の連続関数とする。次の3条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="f" /> は <InlineMath math="U" /> 上で原始関数をもつ。</p>
                <p className="mt-2">(2) <InlineMath math="U" /> 内の曲線に沿った <InlineMath math="f" /> の積分は、始点と終点だけで決まる。</p>
                <p className="mt-2">(3) <InlineMath math="U" /> 内の任意の閉曲線 <InlineMath math="\gamma" /> に対して <InlineMath math="\displaystyle \oint_\gamma f\,dz = 0" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2) は Theorem 4.2-1 による。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (3)：閉曲線 <InlineMath math="\gamma" /> の始点を <InlineMath math="z_0" /> とすると、<InlineMath math="\gamma" /> と定数曲線 <InlineMath math="z_0" /> は始点と終点が同じであり、定数曲線の積分は <InlineMath math="\gamma' = 0" /> より <InlineMath math="0" /> なので、<InlineMath math="\displaystyle \oint_\gamma f\,dz = 0" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\Rightarrow" /> (2)：<InlineMath math="\gamma_1" />、<InlineMath math="\gamma_2" /> の始点と終点が同じなら、<InlineMath math="\gamma_1 + (-\gamma_2)" /> は閉曲線なので、Proposition 4.1-1 より <InlineMath math="\displaystyle \int_{\gamma_1} f\,dz - \int_{\gamma_2} f\,dz = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (1)：<InlineMath math="z_0 \in U" /> を固定する。<InlineMath math="z \in U" /> に対し、<InlineMath math="z_0" /> から <InlineMath math="z" /> への <InlineMath math="U" /> 内の折れ線 <InlineMath math="\sigma_z" /> をとり（<InlineMath math="U" /> は領域なので存在する）、<InlineMath math="\displaystyle F(z) = \int_{\sigma_z} f\,d\zeta" /> とおく。(2) よりこれは折れ線の選び方によらない。<InlineMath math="z \in U" /> と <InlineMath math="D(z, r) \subset U" /> をとり、<InlineMath math="|h| < r" /> とすると、<InlineMath math="\sigma_z + [z, z + h]" /> は <InlineMath math="z_0" /> から <InlineMath math="z + h" /> への <InlineMath math="U" /> 内の折れ線なので</p>
                <BlockMath math="\begin{aligned} F(z + h) - F(z) &= \int_{[z, z + h]} f(\zeta)\,d\zeta \\ &= \int_0^1 f(z + th)h\,dt \end{aligned}" />
                <p className="mt-2">である。したがって</p>
                <BlockMath math="\begin{aligned} &\left|\frac{F(z + h) - F(z)}{h} - f(z)\right| \\ &\quad = \left|\int_0^1 \bigl(f(z + th) - f(z)\bigr)\,dt\right| \\ &\quad \le \max_{|\zeta - z| \le |h|} |f(\zeta) - f(z)| \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="f" /> の連続性より右辺は <InlineMath math="h \to 0" /> で <InlineMath math="0" /> に近づく。よって <InlineMath math="F' = f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                条件 (3) を1つの閉曲線で破れば、原始関数が存在しないことがわかります。
            </p>

            <ContentBox type="example" title={<span>Example 4.2-3 (<InlineMath math="\overline{z}" /> は原始関数をもたない)</span>}>
                <p><InlineMath math="U" /> を任意の開集合とし、<InlineMath math="\overline{D}(a, r) \subset U" /> をとる。<InlineMath math="z = a + re^{it}" /> とすると <InlineMath math="\overline{z} = \overline{a} + re^{-it}" />、<InlineMath math="dz = ire^{it}\,dt" /> なので</p>
                <BlockMath math="\begin{aligned} \oint_{|z - a| = r} \overline{z}\,dz &= \int_0^{2\pi} (\overline{a} + re^{-it})ire^{it}\,dt \\ &= i\overline{a}r\int_0^{2\pi} e^{it}\,dt + ir^2\int_0^{2\pi} dt \\ &= 2\pi ir^2 \neq 0 \end{aligned}" />
                <p className="mt-2">である。よって <InlineMath math="\overline{z}" /> はどんな開集合上でも原始関数をもたない。</p>

            </ContentBox>

            <p className="leading-relaxed">原始関数の存在は、閉曲線上の積分がすべて <InlineMath math="0" /> になることと言い換えられました。したがって次の目標は、どんな正則関数と閉曲線に対してこの積分が <InlineMath math="0" /> になるのかを突き止めることです。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>原始関数 <InlineMath math="F" /> があれば、始点 <InlineMath math="z_0" />、終点 <InlineMath math="z_1" /> の曲線について <InlineMath math="\displaystyle \int_\gamma f\,dz = F(z_1) - F(z_0)" /> であり、閉曲線上の積分は <InlineMath math="0" /> である。</li>
                    <li>領域上の連続関数について、原始関数の存在、積分の経路独立性、すべての閉曲線上の積分が <InlineMath math="0" /> であることは同値である。</li>
                    <li><InlineMath math="1/z" /> は <InlineMath math="\mathbb{C} \setminus \{0\}" /> 上で正則だが原始関数をもたない。<InlineMath math="\overline{z}" /> はどの開集合上でも原始関数をもたない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
