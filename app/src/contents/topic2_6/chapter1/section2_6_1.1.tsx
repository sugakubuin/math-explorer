import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function SeparableEquations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                微分方程式とは、未知の関数とその導関数のあいだに成り立つ関係式のことです。物体の運動、電気回路の電荷、生物の個体数など、「変化の仕方」が法則として与えられる現象は、ほとんどが微分方程式で記述されます。この Chapter 1 では、1階の常微分方程式のうち、積分の計算に帰着して具体的に解ける型を順に学びます。本節ではまず用語を整理し、もっとも基本的な型である変数分離形を扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">常微分方程式の導入</h2>

            <p>
                微分方程式を「解く」とは何をすることなのかをはっきりさせるため、まず方程式の階数と解の意味を定義します。解は関数であり、その関数が定義される区間まで含めて考えることが大切です。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (常微分方程式)">
                <p><InlineMath math="x" /> を独立変数、<InlineMath math="y = y(x)" /> を未知関数とする。<InlineMath math="x" />、<InlineMath math="y" /> と導関数 <InlineMath math="y', y'', \ldots, y^{(n)}" /> のあいだの関係式</p>
                <BlockMath math="F(x, y, y', \ldots, y^{(n)}) = 0" />
                <p className="mt-2">を<b>常微分方程式（ordinary differential equation, ODE）</b>という。現れる導関数の最高階数 <InlineMath math="n" /> をこの方程式の<b>階数（order）</b>といい、<InlineMath math="n" /> 階の方程式を <InlineMath math="n" /> 階常微分方程式という。</p>
                <p className="mt-2">区間 <InlineMath math="I" /> 上で <InlineMath math="n" /> 回微分可能な関数 <InlineMath math="\phi" /> が、すべての <InlineMath math="x \in I" /> で</p>
                <BlockMath math="F(x, \phi(x), \phi'(x), \ldots, \phi^{(n)}(x)) = 0" />
                <p className="mt-2">をみたすとき、<InlineMath math="\phi" /> を区間 <InlineMath math="I" /> 上の<b>解（solution）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (解であることの確認)">
                <p>(1) <InlineMath math="y' = 2x" /> は1階の常微分方程式である。任意の定数 <InlineMath math="C" /> に対し <InlineMath math="\phi(x) = x^2 + C" /> は <InlineMath math="\phi'(x) = 2x" /> をみたすので、<InlineMath math="\mathbb{R}" /> 上の解である。</p>
                <p className="mt-2">(2) <InlineMath math="y'' + y = 0" /> は2階の常微分方程式である。<InlineMath math="\phi(x) = \sin x" /> とすると <InlineMath math="\phi''(x) = -\sin x" /> であるから</p>
                <BlockMath math="\phi''(x) + \phi(x) = -\sin x + \sin x = 0" />
                <p className="mt-2">となり、<InlineMath math="\sin x" /> は <InlineMath math="\mathbb{R}" /> 上の解である。同様に <InlineMath math="\cos x" /> も解である。</p>

            </ContentBox>

            <p>
                Example 1.1-1 (1) のように、1階の方程式の解には任意定数が一つ現れるのが普通です。任意定数を含む解の族と、そこから条件によって選び出した一つの解を区別するために、次の用語を用います。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (一般解・特殊解・特異解)">
                <p><InlineMath math="n" /> 階常微分方程式の解で、<InlineMath math="n" /> 個の任意定数を含む形に表されたものを<b>一般解（general solution）</b>という。一般解の任意定数に特定の値を代入して得られる個々の解を<b>特殊解（particular solution）</b>という。どの定数の値を選んでも一般解からは得られない解を<b>特異解（singular solution）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (初期条件による特殊解の選択)">
                <p><InlineMath math="y' = 2x" /> の一般解は <InlineMath math="y = x^2 + C" /> である（Example 1.1-1）。条件 <InlineMath math="y(0) = 1" /> を課すと、<InlineMath math="x = 0" /> を代入して</p>
                <BlockMath math="1 = 0^2 + C" />
                <p className="mt-2">より <InlineMath math="C = 1" /> となる。したがって条件をみたす特殊解は <InlineMath math="y = x^2 + 1" /> である。</p>

            </ContentBox>

            <p>
                このように、ある点での値を指定する条件を初期条件といい、方程式と初期条件の組を初期値問題といいます。初期値問題の解がいつ存在し、いつただ一つに決まるかは Chapter 2 の主題です。
            </p>

            <ContentBox type="remark" title="常微分方程式と偏微分方程式">
                <p>未知関数が1変数の関数であるとき、方程式に現れるのは常微分（普通の微分）だけなので「常」微分方程式と呼びます。未知関数が多変数で偏導関数を含む方程式は偏微分方程式（partial differential equation, PDE）と呼ばれ、熱の伝わり方や波の伝わり方を記述します。偏微分方程式はより進んだ微分方程式論と偏微分方程式で扱います。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">変数分離形の定義と解法</h2>

            <p>
                一般の1階方程式 <InlineMath math="y' = f(x, y)" /> を積分だけで解くことはできません。しかし右辺が「<InlineMath math="x" /> だけの部分」と「<InlineMath math="y" /> だけの部分」の積に分かれているときは、両辺を整理して <InlineMath math="x" /> の積分と <InlineMath math="y" /> の積分に分けることができます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-3 (変数分離形)">
                <p>区間 <InlineMath math="I" /> 上の連続関数 <InlineMath math="f(x)" /> と区間 <InlineMath math="J" /> 上の連続関数 <InlineMath math="g(y)" /> を用いて</p>
                <BlockMath math="y' = f(x)\,g(y)" />
                <p className="mt-2">と書ける1階常微分方程式を<b>変数分離形（separable equation）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (変数分離形かどうかの判定)">
                <p>(1) <InlineMath math="y' = xy^2" /> は <InlineMath math="f(x) = x" />、<InlineMath math="g(y) = y^2" /> とおけば変数分離形である。</p>
                <p className="mt-2">(2) <InlineMath math="y' = e^{x + y}" /> は <InlineMath math="e^{x+y} = e^x e^y" /> より変数分離形である。</p>
                <p className="mt-2">(3) <InlineMath math="y' = x + y" /> は変数分離形でない。仮に <InlineMath math="x + y = f(x)g(y)" /> と書けたとすると、<InlineMath math="x = 0" /> とおいて <InlineMath math="y = f(0)g(y)" />、<InlineMath math="y = 0" /> とおいて <InlineMath math="x = f(x)g(0)" /> を得る。<InlineMath math="f(0)g(0) = 0" /> であるが、<InlineMath math="f(0) = 0" /> なら第1式から <InlineMath math="y = 0" /> がすべての <InlineMath math="y" /> で成り立つことになり矛盾し、<InlineMath math="g(0) = 0" /> なら第2式から同様に矛盾する。</p>

            </ContentBox>

            <p>
                変数分離形は、形式的には「<InlineMath math="dy/g(y) = f(x)\,dx" /> と変形して両辺を積分する」と覚えられています。この形式的な操作が正しいことを、合成関数の微分を使って確かめておきましょう。
            </p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (変数分離形の解法)">
                <p>変数分離形 <InlineMath math="y' = f(x)g(y)" /> において、<InlineMath math="J" /> 上で <InlineMath math="g(y) \neq 0" /> とする。<InlineMath math="F" /> を <InlineMath math="f" /> の原始関数、<InlineMath math="G" /> を <InlineMath math="1/g" /> の原始関数とする。区間 <InlineMath math="I_0 \subset I" /> 上の微分可能な関数 <InlineMath math="y(x)" />（値は <InlineMath math="J" /> に含まれる）について、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="y" /> は <InlineMath math="I_0" /> 上の解である。</p>
                <p className="mt-2">(2) ある定数 <InlineMath math="C" /> が存在して、すべての <InlineMath math="x \in I_0" /> で</p>
                <BlockMath math="G(y(x)) = F(x) + C" />
                <p>が成り立つ。</p>
                <p className="mt-2">さらに <InlineMath math="G" /> は狭義単調であり、(2) の関係式は <InlineMath math="y(x) = G^{-1}(F(x) + C)" /> と <InlineMath math="y" /> について解ける。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>合成関数の微分法より</p>
                <BlockMath math="\frac{d}{dx}\bigl(G(y(x)) - F(x)\bigr) = \frac{y'(x)}{g(y(x))} - f(x)" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(1) ならば <InlineMath math="y' = f(x)g(y)" /> より右辺は 0 である。導関数が区間上で恒等的に 0 である関数は、平均値の定理により定数であるから、<InlineMath math="G(y(x)) - F(x) = C" /> となり (2) が成り立つ。</p>
                <p className="mt-2">(2) ならば左辺は 0 であるから <InlineMath math="y'(x)/g(y(x)) = f(x)" />、すなわち <InlineMath math="y' = f(x)g(y)" /> となり (1) が成り立つ。</p>
                <p className="mt-2">最後に、<InlineMath math="g" /> は区間 <InlineMath math="J" /> 上で連続かつ 0 にならないので、中間値の定理により <InlineMath math="J" /> 上で常に正か常に負である。したがって <InlineMath math="G' = 1/g" /> も常に正か常に負であり、<InlineMath math="G" /> は狭義単調である。狭義単調な連続関数は逆関数をもつので、<InlineMath math="y(x) = G^{-1}(F(x) + C)" /> と書ける。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理により、変数分離形は「二つの原始関数を求める問題」に帰着しました。代表的な応用例を二つ見ましょう。
            </p>

            <ContentBox type="example" title="Example 1.1-4 (指数成長・指数減衰)">
                <p><InlineMath math="k" /> を定数とし、<InlineMath math="y' = ky" /> を考える。<InlineMath math="y > 0" /> の範囲では <InlineMath math="g(y) = y" />、<InlineMath math="f(x) = k" /> として Theorem 1.1-1 を使うと</p>
                <BlockMath math="\ln y = kx + C_1" />
                <p className="mt-2">となるので <InlineMath math="y = e^{C_1}e^{kx}" /> である。<InlineMath math="y < 0" /> の範囲でも同様に <InlineMath math="\ln|y| = kx + C_1" /> から <InlineMath math="y = -e^{C_1}e^{kx}" /> を得る。さらに <InlineMath math="y = 0" /> も解である（Proposition 1.1-1）。これらをまとめて、一般解は</p>
                <BlockMath math="y = Ce^{kx} \quad (C \text{ は任意定数})" />
                <p className="mt-2">と書ける。</p>
                <p className="mt-2"><InlineMath math="k > 0" /> のときは細菌の増殖のような指数成長、<InlineMath math="k < 0" /> のときは放射性物質の崩壊のような指数減衰を表す。<InlineMath math="k = -\lambda" />（<InlineMath math="\lambda > 0" />）とすると、量が初めの半分になる時刻 <InlineMath math="T" /> は <InlineMath math="e^{-\lambda T} = 1/2" /> から</p>
                <BlockMath math="T = \frac{\ln 2}{\lambda}" />
                <p className="mt-2">と計算できる。これを半減期という。たとえば <InlineMath math="\lambda = 0.1" /> ならば <InlineMath math="T = 0.693\ldots/0.1 \approx 6.93" /> である。</p>

            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>半減期。<InlineMath math="\lambda=0.1" /> のとき、量が半分になる時刻は <InlineMath math="T=\ln 2/\lambda\approx 6.93" /> であり、その後も <InlineMath math="T" /> ごとに半分になる。</>}>
                <Fig1_1_1 />
            </Figure>

            <p className="leading-relaxed">解が円になる例を調べます。</p>

            <ContentBox type="example" title="Example 1.1-5 (解曲線が円になる例)">
                <p>初期値問題 <InlineMath math="y' = -x/y" />、<InlineMath math="y(3) = 4" /> を解く。<InlineMath math="y > 0" /> の範囲で <InlineMath math="f(x) = -x" />、<InlineMath math="g(y) = 1/y" /> とすると、<InlineMath math="1/g(y) = y" /> の原始関数は <InlineMath math="y^2/2" /> であるから、Theorem 1.1-1 より</p>
                <BlockMath math="\frac{y^2}{2} = -\frac{x^2}{2} + C" />
                <p className="mt-2">となる。初期条件を代入すると <InlineMath math="8 = -9/2 + C" /> より <InlineMath math="C = 25/2" /> であり、<InlineMath math="x^2 + y^2 = 25" /> を得る。<InlineMath math="y > 0" /> を考えて</p>
                <BlockMath math="y = \sqrt{25 - x^2} \quad (-5 < x < 5)" />
                <p className="mt-2">が解である。実際 <InlineMath math="y' = -x/\sqrt{25 - x^2} = -x/y" /> となり、方程式をみたす。<InlineMath math="x = \pm 5" /> では <InlineMath math="y = 0" /> となって右辺 <InlineMath math="-x/y" /> が定義されないので、解はこの開区間で終わる。</p>

            </ContentBox>

            <p>
                Example 1.1-5 では、解の定義域が方程式から自然に制限されました。解を求めたら、どの区間で解になっているかまで確認する習慣をつけましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定数解と特異解</h2>

            <p>
                Theorem 1.1-1 では <InlineMath math="g(y) \neq 0" /> を仮定し、<InlineMath math="g(y)" /> で割る操作をしました。<InlineMath math="g" /> が 0 になる値では別の解が生じます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (定数解)">
                <p><InlineMath math="c \in J" /> が <InlineMath math="g(c) = 0" /> をみたすならば、定数関数 <InlineMath math="y(x) = c" /> は変数分離形 <InlineMath math="y' = f(x)g(y)" /> の <InlineMath math="I" /> 上の解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y(x) = c" /> とすると、左辺は <InlineMath math="y'(x) = 0" /> であり、右辺は <InlineMath math="f(x)g(c) = f(x) \cdot 0 = 0" /> である。よって両辺は <InlineMath math="I" /> 上で一致し、<InlineMath math="y = c" /> は解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                定数解は、Theorem 1.1-1 の手続きで得られる一般解に含まれないことがあります。次の例で確かめましょう。
            </p>

            <ContentBox type="example" title="Example 1.1-6 (一般解に含まれない定数解)">
                <p><InlineMath math="y' = y^2" /> を考える。<InlineMath math="y \neq 0" /> の範囲では <InlineMath math="1/y^2" /> の原始関数 <InlineMath math="-1/y" /> を使って</p>
                <BlockMath math="-\frac{1}{y} = x + C" />
                <p className="mt-2">となり、<InlineMath math="y = -1/(x + C)" /> を得る。一方、<InlineMath math="g(y) = y^2" /> は <InlineMath math="y = 0" /> で 0 になるので、Proposition 1.1-1 より <InlineMath math="y = 0" /> も解である。しかし <InlineMath math="-1/(x + C)" /> はどの <InlineMath math="C" /> に対しても 0 にならないので、<InlineMath math="y = 0" /> はこの形の一般解からは得られない。この意味で <InlineMath math="y = 0" /> は Definition 1.1-2 の特異解である。</p>

            </ContentBox>

            <p>
                なお、<InlineMath math="y = -1/(x + C)" /> は <InlineMath math="x = -C" /> で定義されないので、実際には <InlineMath math="x < -C" /> と <InlineMath math="x > -C" /> の二つの区間で別々に解になっています。この「解が有限の点で発散する」現象は §2.1 で改めて扱います。
            </p>

            <ContentBox type="remark" title="割る前に確認すること">
                <p>変数分離形を解くときは、<InlineMath math="g(y)" /> で割る前に <InlineMath math="g(y) = 0" /> となる値 <InlineMath math="c" /> を求め、定数解 <InlineMath math="y = c" /> を拾っておく必要があります。これを忘れると、Example 1.1-6 の <InlineMath math="y = 0" /> のような解を見落とします。特に初期条件が <InlineMath math="y(x_0) = c" />（<InlineMath math="g(c) = 0" />）のときは、求める解そのものが定数解です。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「変数分離形」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「1階線形方程式」を扱います。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>常微分方程式の解は区間上の関数であり、<InlineMath math="n" /> 階の方程式の一般解は <InlineMath math="n" /> 個の任意定数を含む。</li>
                    <li>変数分離形 <InlineMath math="y' = f(x)g(y)" /> は、<InlineMath math="g \neq 0" /> の範囲で <InlineMath math="G(y) = F(x) + C" /> と同値であり、積分の計算に帰着する（Theorem 1.1-1）。</li>
                    <li>指数成長・減衰 <InlineMath math="y' = ky" /> の一般解は <InlineMath math="y = Ce^{kx}" /> であり、半減期は <InlineMath math="(\ln 2)/\lambda" /> である。</li>
                    <li><InlineMath math="g(c) = 0" /> ならば <InlineMath math="y = c" /> は定数解であり、一般解に含まれない特異解になることがある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
