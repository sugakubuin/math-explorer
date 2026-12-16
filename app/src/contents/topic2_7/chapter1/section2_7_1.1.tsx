import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DivisibilityBasics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                整数論は、整数の性質を調べる数学の分野です。その出発点は「割り切れる」という関係です。本節では整除を定義し、以後のすべての議論で使う推移性と線形性、そして整除と大小関係のつながりを確かめます。証明はどれも短いものですが、Chapter 2 以降でくり返し引用する基本的な道具になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整除の定義</h2>

            <p>
                小学校以来、「12 は 3 で割り切れる」といった言い方をしてきました。これを、割り算を使わずに掛け算だけで表すのが整数論の流儀です。割り算を避けると、負の数や <InlineMath math="0" /> も同じ形で扱えます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (整除)">
                <p>整数 <InlineMath math="a, b" /> について、<InlineMath math="b = ka" /> となる整数 <InlineMath math="k" /> が存在するとき、<InlineMath math="a" /> は <InlineMath math="b" /> を<b>割り切る（divide）</b>といい、</p>
                <BlockMath math="a \mid b" />
                <p className="mt-2">と書く。このとき <InlineMath math="a" /> を <InlineMath math="b" /> の<b>約数（divisor）</b>または<b>因数</b>といい、<InlineMath math="b" /> を <InlineMath math="a" /> の<b>倍数（multiple）</b>という。<InlineMath math="a" /> が <InlineMath math="b" /> を割り切らないことを <InlineMath math="a \nmid b" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (整除の判定)">
                <p>(1) <InlineMath math="12 = 4 \cdot 3" /> なので <InlineMath math="3 \mid 12" /> である。<InlineMath math="12 = (-3) \cdot (-4)" /> なので <InlineMath math="-4 \mid 12" /> でもある。</p>
                <p className="mt-2">(2) <InlineMath math="12 = 5k" /> となる整数 <InlineMath math="k" /> は存在しないので <InlineMath math="5 \nmid 12" /> である。</p>
                <p className="mt-2">(3) 任意の整数 <InlineMath math="a" /> について <InlineMath math="0 = 0 \cdot a" /> なので <InlineMath math="a \mid 0" /> である。</p>
                <p className="mt-2">(4) <InlineMath math="0 \mid b" /> とすると <InlineMath math="b = k \cdot 0 = 0" /> である。したがって <InlineMath math="0" /> が割り切るのは <InlineMath math="0" /> だけである。</p>

            </ContentBox>

            <p>
                定義の記号 <InlineMath math="a \mid b" /> は「<InlineMath math="a" /> が <InlineMath math="b" /> を割る」という関係を表す記号で、分数 <InlineMath math="a/b" /> や割り算の結果を表すものではありません。<InlineMath math="a \mid b" /> は真か偽かのどちらかをとる主張であり、数ではないことに注意してください。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">推移性と線形性</h2>

            <p>
                整除の関係を組み合わせて使うための、二つの基本性質を示します。一つ目は、約数の約数はまた約数であるという性質です。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (整除の推移性)">
                <p>整数 <InlineMath math="a, b, c" /> について、<InlineMath math="a \mid b" /> かつ <InlineMath math="b \mid c" /> ならば <InlineMath math="a \mid c" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \mid b" /> より <InlineMath math="b = ka" /> となる整数 <InlineMath math="k" /> があり、<InlineMath math="b \mid c" /> より <InlineMath math="c = lb" /> となる整数 <InlineMath math="l" /> がある。代入すると</p>
                <BlockMath math="c = lb = l(ka) = (lk)a" />
                <p className="mt-2">であり、<InlineMath math="lk" /> は整数なので <InlineMath math="a \mid c" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                推移性を数値で確かめておきます。
            </p>

            <ContentBox type="example" title="Example 1.1-2 (推移性の確認)">
                <p><InlineMath math="24 = 4 \cdot 6" /> より <InlineMath math="6 \mid 24" />、<InlineMath math="120 = 5 \cdot 24" /> より <InlineMath math="24 \mid 120" /> である。Proposition 1.1-1 より <InlineMath math="6 \mid 120" /> であり、実際 <InlineMath math="120 = 20 \cdot 6" /> で、<InlineMath math="20 = 5 \cdot 4" /> は証明中の <InlineMath math="lk" /> にあたる。</p>

            </ContentBox>

            <p>
                二つ目の性質は、共通の約数をもつ数どうしを足したり引いたりしても、その約数で割り切れるというものです。最大公約数やユークリッドの互除法の議論では、この性質を何度も使います。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (整除の線形性)">
                <p>整数 <InlineMath math="a, b, c" /> について、<InlineMath math="a \mid b" /> かつ <InlineMath math="a \mid c" /> ならば、任意の整数 <InlineMath math="m, n" /> に対して</p>
                <BlockMath math="a \mid (mb + nc)" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b = ka" />、<InlineMath math="c = la" /> となる整数 <InlineMath math="k, l" /> がある。すると</p>
                <BlockMath math="mb + nc = mka + nla = (mk + nl)a" />
                <p className="mt-2">であり、<InlineMath math="mk + nl" /> は整数なので <InlineMath math="a \mid (mb + nc)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="m = 1" />、<InlineMath math="n = \pm 1" /> とすると、<InlineMath math="a" /> は和 <InlineMath math="b + c" /> と差 <InlineMath math="b - c" /> をともに割り切ることがわかります。次の例の (2) のように、この性質から公約数についての情報を引き出せます。
            </p>

            <ContentBox type="example" title="Example 1.1-3 (線形性の応用)">
                <p>(1) <InlineMath math="18 = 3 \cdot 6" />、<InlineMath math="42 = 7 \cdot 6" /> より <InlineMath math="6 \mid 18" />、<InlineMath math="6 \mid 42" /> である。Proposition 1.1-2 で <InlineMath math="m = 3" />、<InlineMath math="n = -1" /> とすると <InlineMath math="6 \mid (3 \cdot 18 - 42) = 12" /> であり、実際 <InlineMath math="12 = 2 \cdot 6" /> である。</p>
                <p className="mt-2">(2) 整数 <InlineMath math="d" /> が <InlineMath math="n" /> と <InlineMath math="n + 1" /> をともに割り切るとする。Proposition 1.1-2 を <InlineMath math="b = n + 1" />、<InlineMath math="c = n" /> と係数 <InlineMath math="1, -1" /> に使うと</p>
                <BlockMath math="d \mid \bigl((n + 1) - n\bigr) = 1" />
                <p className="mt-2">となる。<InlineMath math="1" /> の約数は <InlineMath math="\pm 1" /> だけなので、連続する二つの整数の公約数は <InlineMath math="\pm 1" /> に限られる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整除と大小関係</h2>

            <p>
                割り切る数は、割り切られる数より絶対値が大きくなれません。この当たり前に見える事実は、約数が有限個しかないことや、最大公約数が存在することを保証します。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-3 (約数の大きさ)">
                <p>整数 <InlineMath math="a, b" /> について、<InlineMath math="a \mid b" /> かつ <InlineMath math="b \neq 0" /> ならば <InlineMath math="|a| \leq |b|" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b = ka" /> となる整数 <InlineMath math="k" /> がある。<InlineMath math="b \neq 0" /> なので <InlineMath math="k \neq 0" /> であり、<InlineMath math="k" /> は整数だから <InlineMath math="|k| \geq 1" /> である。したがって</p>
                <BlockMath math="|b| = |k||a| \geq |a|" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を両方向に使うと、互いに割り切り合う二つの整数は符号を除いて等しいことがわかります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-4 (互いに割り切り合う整数)">
                <p>整数 <InlineMath math="a, b" /> について、<InlineMath math="a \mid b" /> かつ <InlineMath math="b \mid a" /> ならば <InlineMath math="b = \pm a" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a = 0" /> のとき、<InlineMath math="a \mid b" /> より <InlineMath math="b = k \cdot 0 = 0" /> なので <InlineMath math="b = a" /> である。</p>
                <p className="mt-2"><InlineMath math="a \neq 0" /> のとき、<InlineMath math="b \mid a" /> より <InlineMath math="a = lb" /> と書け、<InlineMath math="a \neq 0" /> なので <InlineMath math="b \neq 0" /> である。Proposition 1.1-3 を <InlineMath math="a \mid b" /> と <InlineMath math="b \mid a" /> に使うと <InlineMath math="|a| \leq |b|" /> かつ <InlineMath math="|b| \leq |a|" /> なので <InlineMath math="|a| = |b|" />、すなわち <InlineMath math="b = \pm a" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Proposition 1.1-3 の仮定 <InlineMath math="b \neq 0" /> が必要であることも、例で確かめておきます。
            </p>

            <ContentBox type="example" title="Example 1.1-4 (約数の列挙と仮定の必要性)">
                <p>(1) <InlineMath math="12" /> の正の約数 <InlineMath math="a" /> は、Proposition 1.1-3 より <InlineMath math="1 \leq a \leq 12" /> をみたす。この範囲を調べると、正の約数は <InlineMath math="1, 2, 3, 4, 6, 12" /> の <InlineMath math="6" /> 個である。負の約数はその符号を変えたものなので、約数は全部で <InlineMath math="12" /> 個ある。</p>
                <p className="mt-2">(2) <InlineMath math="b = 0" /> を許すと結論は成り立たない。<InlineMath math="5 \mid 0" /> であるが <InlineMath math="|5| > |0|" /> である。実際 <InlineMath math="0" /> はすべての整数を約数にもつ。</p>

            </ContentBox>

            <p>
                ここまでで、整除の関係について必要な基本性質がそろいました。最後に、整除を「順序」の観点から眺めておきます。
            </p>

            <ContentBox type="remark" title="整除関係は順序に近い">
                <p>正の整数だけを考えると、整除関係 <InlineMath math="a \mid b" /> は、反射律（<InlineMath math="a \mid a" />）、推移律（Proposition 1.1-1）、反対称律（<InlineMath math="a \mid b" /> かつ <InlineMath math="b \mid a" /> ならば <InlineMath math="a = b" />、Proposition 1.1-4）をみたします。このような関係を半順序といい、素朴集合論で学ぶ順序集合の典型例です。ただし大小関係 <InlineMath math="\leq" /> と違い、<InlineMath math="2" /> と <InlineMath math="3" /> のようにどちらもどちらを割り切らない組があります。負の数まで含めると反対称律は「符号を除いて」しか成り立たない点にも注意してください。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「整除の定義と基本性質」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「最大公約数の定義と性質」を扱います。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="b = ka" /> となる整数 <InlineMath math="k" /> があるとき <InlineMath math="a \mid b" /> と書き、<InlineMath math="a" /> を <InlineMath math="b" /> の約数、<InlineMath math="b" /> を <InlineMath math="a" /> の倍数という。</li>
                    <li>整除は推移性（Proposition 1.1-1）と線形性（Proposition 1.1-2）をもつ。</li>
                    <li><InlineMath math="a \mid b" />、<InlineMath math="b \neq 0" /> ならば <InlineMath math="|a| \leq |b|" /> であり、互いに割り切り合う整数は符号を除いて等しい（Proposition 1.1-3、Proposition 1.1-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
