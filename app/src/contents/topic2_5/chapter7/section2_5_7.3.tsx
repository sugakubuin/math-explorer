import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ContinuousMapsOnCompactSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                コンパクト空間上の連続写像は、通常の位相空間では成り立たない極めて強力な性質をいくつか持っています。
                本節では、解析学の基礎となる最大値定理、トポロジーにおいて同相写像を判定する際に非常に便利な「コンパクト同相定理」、およびコンパクト距離空間上の一様連続性（ハイネ＝カントールの定理）を扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最大値定理</h2>

            <p>
                「有界閉区間上の連続関数は最大値・最小値を持つ」という微積分学の定理は、位相空間の言葉を用いると、コンパクト性によって次のように一般化されます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (最大値定理 / Extreme Value Theorem)">
                <p>
                    <InlineMath math="X" /> を空でないコンパクト空間とし、<InlineMath math="f: X \to \mathbb{R}" /> を連続写像（実数値関数）とする。
                    このとき、<InlineMath math="f" /> は <InlineMath math="X" /> 上で最大値および最小値を達成する。
                    すなわち、ある点 <InlineMath math="x_{max}, x_{min} \in X" /> が存在して、任意の <InlineMath math="x \in X" /> に対し
                    <BlockMath math="f(x_{min}) \le f(x) \le f(x_{max})" />
                    が成り立つ。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(X) \subset \mathbb{R}" /> は、Theorem 7.2-1 よりコンパクトである。</p>
                <p className="mt-2"><InlineMath math="f(X)" /> は有界である。<InlineMath math="\{(-n, n)\}_{n \geq 1}" /> は <InlineMath math="f(X)" /> の開被覆であるから、有限部分被覆があり、<InlineMath math="f(X) \subset (-N, N)" /> となる <InlineMath math="N" /> がある。したがって、<InlineMath math="M = \sup f(X)" /> と <InlineMath math="m = \inf f(X)" /> が存在する（<InlineMath math="X" /> は空でない）。</p>
                <p className="mt-2"><InlineMath math="f(X)" /> は閉集合である。<InlineMath math="\mathbb{R}" /> はハウスドルフ空間であるから、コンパクト集合 <InlineMath math="f(X)" /> は閉集合である（Theorem 7.2-2）。上限 <InlineMath math="M" /> は <InlineMath math="f(X)" /> の触点であるから（<InlineMath math="M" /> の任意の近傍は <InlineMath math="f(X)" /> の点を含む）、<InlineMath math="M \in \overline{f(X)} = f(X)" /> である。同様に <InlineMath math="m \in f(X)" /> である。</p>
                <p className="mt-2">よって、<InlineMath math="f(x_{\max}) = M" />、<InlineMath math="f(x_{\min}) = m" /> をみたす <InlineMath math="x_{\max}, x_{\min} \in X" /> が存在し、任意の <InlineMath math="x \in X" /> について <InlineMath math="f(x_{\min}) \leq f(x) \leq f(x_{\max})" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                最大値の定理が、コンパクト空間上の連続関数に対して成り立つことを使ってみます。
            </p>
            <ContentBox type="example" title="Example 7.3-1 (最大値定理の適用)">
                <p>関数 <InlineMath math="f(x) = x^3 - x" /> を閉区間 <InlineMath math="[-1, 1]" /> 上で考える。<InlineMath math="[-1, 1]" /> はコンパクトであるから、<InlineMath math="f" /> は最大値と最小値をもつ。実際、<InlineMath math="f'(x) = 3x^2 - 1" /> より、<InlineMath math="f" /> は <InlineMath math="x = -1/\sqrt{3}" /> で最大値 <InlineMath math="2\sqrt{3}/9" />、<InlineMath math="x = 1/\sqrt{3}" /> で最小値 <InlineMath math="-2\sqrt{3}/9" /> をとる（端点では <InlineMath math="f(\pm 1) = 0" /> である）。</p>
                <p className="mt-2">一方、コンパクトでない <InlineMath math="(0, 1)" /> 上の関数 <InlineMath math="g(x) = x" /> は、値域が <InlineMath math="(0, 1)" /> であり、最大値も最小値ももたない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンパクト同相定理</h2>

            <p>
                通常、写像が同相写像であることを示すには「全単射」「連続」に加えて「逆写像も連続」であることを示す必要があります。
                しかし、定義域がコンパクトで値域がハウスドルフであれば、逆写像の連続性は自動的に従います。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (コンパクト同相定理)">
                <p>
                    <InlineMath math="X" /> をコンパクト空間、<InlineMath math="Y" /> をハウスドルフ空間とする。
                    連続な全単射 <InlineMath math="f: X \to Y" /> は同相写像である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    逆写像 <InlineMath math="f^{-1}: Y \to X" /> が連続であることを示す。
                    これは、「<InlineMath math="X" /> の任意の閉集合 <InlineMath math="A" /> に対して、その <InlineMath math="f^{-1}" /> による逆像（すなわち <InlineMath math="f(A)" />）が <InlineMath math="Y" /> の閉集合である」ことを示せばよい。
                </p>
                <p className="mt-2">
                    <InlineMath math="A \subset X" /> を任意の閉集合とする。
                </p>
                <ol className="list-decimal list-inside space-y-2 mt-2 ml-4">
                    <li><InlineMath math="X" /> はコンパクトであり、<InlineMath math="A" /> はその閉部分集合なので、<InlineMath math="A" /> はコンパクトである（Proposition 7.2-1）。</li>
                    <li>連続写像によるコンパクト集合の像はコンパクトなので、<InlineMath math="f(A)" /> はコンパクトである（Theorem 7.2-1）。</li>
                    <li><InlineMath math="Y" /> はハウスドルフ空間であり、コンパクト部分集合 <InlineMath math="f(A)" /> は <InlineMath math="Y" /> の閉集合である（Theorem 7.2-2）。</li>
                </ol>
                <p className="mt-2">
                    以上より、<InlineMath math="f" /> による閉集合の像は閉集合である（すなわち <InlineMath math="f" /> は閉写像である）。
                    全単射な閉写像の逆写像は連続であるため、<InlineMath math="f" /> は同相写像である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                コンパクト空間からハウスドルフ空間への連続な全単射が同相写像になる定理を、具体例で使います。
            </p>
            <ContentBox type="example" title="Example 7.3-2 (コンパクト同相定理の応用)">
                <p><InlineMath math="f: [0, 1] \to [0, 1]" />、<InlineMath math="f(x) = x^2" /> は連続な全単射であり、<InlineMath math="[0, 1]" /> はコンパクト、ハウスドルフであるから、Theorem 7.3-2 より同相写像である（逆写像は <InlineMath math="\sqrt{x}" />）。</p>
                <p className="mt-2">また、Example 5.4-1 の <InlineMath math="[0, 1]/\sim" /> から <InlineMath math="S^1" /> への写像 <InlineMath math="\bar{f}([t]) = (\cos 2\pi t, \sin 2\pi t)" /> は連続な全単射である（Theorem 5.3-1）。<InlineMath math="[0, 1]/\sim" /> は <InlineMath math="[0, 1]" /> の連続像としてコンパクトであり（Theorem 7.2-1）、<InlineMath math="S^1" /> はハウスドルフであるから、Theorem 7.3-2 より <InlineMath math="\bar{f}" /> は同相写像である。これは Example 5.4-1 の別証明を与える。</p>
            </ContentBox>


            <p>
                定理の仮定にハウスドルフ性が必要な理由を整理します。
            </p>
            <ContentBox type="remark" title="なぜハウスドルフ性が必要か">
                <p>値域 <InlineMath math="Y" /> がハウスドルフでない場合、Theorem 7.3-2 は成り立たないことがあります。たとえば、<InlineMath math="X = [0, 1]" /> の通常の位相 <InlineMath math="\mathcal{O}_1" />（コンパクト）と、同じ集合上の密着位相 <InlineMath math="\mathcal{O}_2 = \{\emptyset, X\}" /> について、恒等写像 <InlineMath math="(X, \mathcal{O}_1) \to (X, \mathcal{O}_2)" /> は連続な全単射ですが、<InlineMath math="\mathcal{O}_1 \neq \mathcal{O}_2" /> であるから同相ではありません。密着位相の空間はハウスドルフでなく、コンパクト集合が閉集合になるとは限らないため（Theorem 7.2-2）、証明が成り立たないのです。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p>
                「連続であること」と「一様連続であること」の間には、通常大きな隔たりがあります。
                しかし、定義域がコンパクトな距離空間であれば、連続性は自動的に一様連続性を引き起こします。
                この結果は、積分論（リーマン積分の可積分性など）において決定的な役割を果たします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一様連続性の復習</h2>

            <p>
                まず、距離空間における一様連続性の定義を思い出しましょう。
            </p>

            <ContentBox type="definition" title="Definition 7.3-1 (一様連続性)">
                <p>
                    2つの距離空間 <InlineMath math="(X, d_X), (Y, d_Y)" /> の間の写像 <InlineMath math="f: X \to Y" /> が<strong>一様連続 (Uniformly continuous)</strong> であるとは、
                    任意の <InlineMath math="\varepsilon > 0" /> に対し、<strong><InlineMath math="x" /> に依存しない</strong> <InlineMath math="\delta > 0" /> が存在して、
                    <BlockMath math="d_X(x_1, x_2) < \delta \implies d_Y(f(x_1), f(x_2)) < \varepsilon" />
                    が任意の <InlineMath math="x_1, x_2 \in X" /> について成り立つことをいう。
                </p>
            </ContentBox>

            <p className="mt-4">
                通常の連続性では、点 <InlineMath math="x" /> ごとに適切な <InlineMath math="\delta" /> を選ぶ必要がありますが、一様連続性では「空間全体で通用する単一の <InlineMath math="\delta" />」が取れることを要求しています。
            </p>

            <ContentBox type="example" title="Example 7.3-3 (一様連続な関数の例)">
                <p><InlineMath math="\mathbb{R}" /> 上の一次関数 <InlineMath math="f(x) = ax + b" />（<InlineMath math="a \neq 0" />）は一様連続である。任意の <InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="\delta = \varepsilon / |a|" /> とおくと、<InlineMath math="|x_1 - x_2| < \delta" /> のとき、次が成り立つ。</p>
                <BlockMath math="|f(x_1) - f(x_2)| = |a| |x_1 - x_2| < |a| \delta = \varepsilon" />
                <p className="mt-2">この <InlineMath math="\delta" /> は位置 <InlineMath math="x" /> に依存しない。<InlineMath math="a = 0" /> のとき、<InlineMath math="f" /> は定数関数で、任意の <InlineMath math="\delta" /> でよい。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-4 (連続だが一様連続でない例)">
                <p>
                    <InlineMath math="\mathbb{R}" /> 上の関数 <InlineMath math="f(x) = x^2" /> は連続であるが、一様連続ではない。
                </p>
                <p className="mt-2 text-sm">
                    <InlineMath math="x" /> が大きくなるほど、同じ幅 <InlineMath math="\delta" /> に対する関数の変化が激しくなるためである。
                    例えば <InlineMath math="x_n = n, y_n = n + 1/n" /> とおくと、<InlineMath math="|x_n - y_n| \to 0" /> であるが、
                    <BlockMath math="\begin{aligned} |f(x_n) - f(y_n)| &= |n^2 - (n + 1/n)^2| \\ &= |2 + 1/n^2| > 2 \end{aligned}" />
                    となり、どれほど <InlineMath math="\delta" /> を小さくしても、遠くの方で差を <InlineMath math="\varepsilon" /> 以下に抑えることができない。
                </p>
                <p className="mt-2">
                    しかし、<strong>定義域をコンパクトな閉区間 <InlineMath math="[a, b]" /> に制限すれば</strong>、ハイネ＝カントールの定理により一様連続になる。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハイネ＝カントールの定理</h2>

            <p>
                コンパクト性は、局所的な <InlineMath math="\delta" /> を大域的な <InlineMath math="\delta" /> へと結びつける架け橋となります。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-3 (ハイネ＝カントールの定理 / Heine-Cantor Theorem)">
                <p>
                    <InlineMath math="X" /> をコンパクト距離空間、<InlineMath math="Y" /> を距離空間とする。
                    連続写像 <InlineMath math="f: X \to Y" /> は一様連続である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    背理法を用いる。
                    <InlineMath math="f" /> が一様連続でないと仮定すると、ある <InlineMath math="\varepsilon > 0" /> が存在して、
                    任意の <InlineMath math="\delta > 0" /> に対し、<InlineMath math="d_X(x, y) < \delta" /> であるが <InlineMath math="d_Y(f(x), f(y)) \ge \varepsilon" /> となるような点ペア <InlineMath math="(x, y)" /> が存在する。
                </p>
                <p className="mt-2">
                    特に、<InlineMath math="\delta = 1/n" /> (<InlineMath math="n = 1, 2, \dots" />) とおくと、各 <InlineMath math="n" /> に対し
                    <BlockMath math="d_X(x_n, y_n) < 1/n \quad \text{かつ} \quad d_Y(f(x_n), f(y_n)) \ge \varepsilon" />
                    を満たす点列 <InlineMath math="\{x_n\}, \{y_n\}" /> がとれる。
                </p>
                <p className="mt-2">
                    <InlineMath math="X" /> はコンパクト（したがって §7.6 より逐次コンパクト）なので、<InlineMath math="\{x_n\}" /> はある点 <InlineMath math="x^* \in X" /> に収束する部分列 <InlineMath math="\{x_{n_k}\}" /> を持つ。
                    このとき <InlineMath math="d_X(y_{n_k}, x^*) \le d_X(y_{n_k}, x_{n_k}) + d_X(x_{n_k}, x^*) \to 0" /> なので、<InlineMath math="\{y_{n_k}\}" /> も同じ点 <InlineMath math="x^*" /> に収束する。
                </p>
                <p className="mt-2">
                    <InlineMath math="f" /> は <InlineMath math="x^*" /> で連続なので、
                    <BlockMath math="f(x_{n_k}) \to f(x^*), \quad f(y_{n_k}) \to f(x^*)" />
                    が成り立つ。したがって <InlineMath math="d_Y(f(x_{n_k}), f(y_{n_k})) \to 0" /> となるはずだが、これは常に <InlineMath math="\ge \varepsilon" /> であるという仮定に矛盾する。
                    よって、<InlineMath math="f" /> は一様連続である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                コンパクト区間上の連続関数が一様連続になることを、定理から導きます。
            </p>
            <ContentBox type="example" title="Example 7.3-5 (コンパクト区間上の関数の一様連続性)">
                <p><InlineMath math="f(x) = x^2" /> は <InlineMath math="\mathbb{R}" /> 上では一様連続でないが、コンパクトな閉区間 <InlineMath math="[0, 2]" /> 上では、Theorem 7.3-3 により一様連続である。実際、<InlineMath math="|f(x) - f(y)| = |x + y||x - y| \leq 4|x - y|" /> であるから、<InlineMath math="\delta = \varepsilon / 4" /> とすればよい。</p>
            </ContentBox>


            <p>
                一様連続性は、積分論でも重要な役割を果たします。
            </p>
            <ContentBox type="remark" title="積分論への応用">
                <p>
                    一様連続性は、解析学において「近似」を行う際に極めて重要です。
                    例えば、閉区間 <InlineMath math="[a, b]" /> 上の連続関数をリーマン和で近似する際、区間を十分に細かく区切れば、関数値の変動を全体として一定以下に抑えられることがこの定理によって保証されます。
                    もし一様連続でなければ、特定の場所でいくら細かく区切っても急激な変化を捉えきれない、という事態が起こり得ます。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「コンパクト空間上の連続写像」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §7.4 では「積空間のコンパクト性とチコノフの定理」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>最大値定理</strong>：コンパクト空間上の実数値連続関数は必ず最大値と最小値を持つ。</li>
                    <li><strong>コンパクト同相定理</strong>：「コンパクト <InlineMath math="\to" /> ハウスドルフ」の連続全単射は、自動的に逆も連続になり、同相写像となる。</li>
                    <li>この定理は、図形の同一視（商空間）が元の図形といつ同相になるかを判定する際などに非常に強力な道具となる。</li>
                    <li><strong>一様連続</strong>：<InlineMath math="\delta" /> の選択が場所（点）に依存しない強力な連続性。</li>
                    <li><strong>ハイネ＝カントールの定理</strong>：コンパクトな距離空間上の連続関数は、必ず一様連続になる。</li>
                    <li>コンパクト・ハウスドルフ空間への連続な全単射は、同相写像である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
