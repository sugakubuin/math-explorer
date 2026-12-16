import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LipschitzCondition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §2.1 で見たように、初期値問題の解の存在や一意性は自明ではありません。本節では、解の一意性を保証する鍵となるリプシッツ条件を導入します。リプシッツ条件は「右辺 <InlineMath math="f" /> が <InlineMath math="y" /> について急激に変化しない」ことを表す条件で、<InlineMath math="f" /> が滑らかならたいてい成り立ちますが、微分可能でなくても成り立つことがあります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リプシッツ条件</h2>

            <p>
                二つの解の差がどのように広がるかを調べるには、<InlineMath math="f(x, y_1)" /> と <InlineMath math="f(x, y_2)" /> の差を <InlineMath math="y_1 - y_2" /> で抑えられると便利です。この評価を条件として定めます。
            </p>

            <ContentBox type="definition" title="Definition 2.2-1 (リプシッツ条件)">
                <p><InlineMath math="D" /> を平面の部分集合とし、<InlineMath math="f : D \to \mathbb{R}" /> とする。定数 <InlineMath math="L \geq 0" /> が存在して、<InlineMath math="(x, y_1), (x, y_2) \in D" /> ならば</p>
                <BlockMath math="|f(x, y_1) - f(x, y_2)| \leq L|y_1 - y_2|" />
                <p className="mt-2">が成り立つとき、<InlineMath math="f" /> は <InlineMath math="D" /> 上で<b><InlineMath math="y" /> に関するリプシッツ条件（Lipschitz condition）</b>をみたすといい、<InlineMath math="L" /> を<b>リプシッツ定数（Lipschitz constant）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (領域によってリプシッツ条件が変わる例)">
                <p><InlineMath math="f(x, y) = y^2" /> を考える。</p>
                <p className="mt-2">(1) 帯 <InlineMath math="D = \{(x, y) : |y| \leq M\}" /> 上では</p>
                <BlockMath math="|y_1^2 - y_2^2| = |y_1 + y_2|\,|y_1 - y_2| \leq 2M|y_1 - y_2|" />
                <p className="mt-2">であるから、<InlineMath math="L = 2M" /> のリプシッツ条件をみたす。</p>
                <p className="mt-2">(2) 平面全体ではリプシッツ条件をみたさない。仮に <InlineMath math="L" /> があるとすると、<InlineMath math="y_1 = n + 1" />、<InlineMath math="y_2 = n" /> として <InlineMath math="|y_1^2 - y_2^2| = 2n + 1 \leq L" /> がすべての自然数 <InlineMath math="n" /> で成り立つことになり、矛盾する。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (微分可能でないリプシッツ関数)">
                <p><InlineMath math="f(x, y) = |y|" /> は <InlineMath math="y = 0" /> で <InlineMath math="y" /> について微分可能でない。しかし三角不等式から <InlineMath math="\bigl||y_1| - |y_2|\bigr| \leq |y_1 - y_2|" /> が成り立つので、平面全体で <InlineMath math="L = 1" /> のリプシッツ条件をみたす。</p>

            </ContentBox>

            <p>
                Example 2.2-1 のように、リプシッツ条件をみたすかどうかは考える領域に依存します。微分方程式の理論では、初期点のまわりの閉長方形の上でこの条件を確かめるのが基本です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">偏微分によるリプシッツ条件の十分条件</h2>

            <p>
                定義に従ってリプシッツ条件を確かめるのは手間がかかります。<InlineMath math="f" /> が <InlineMath math="y" /> について微分可能なら、偏導関数の大きさを調べるだけで済みます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (偏導関数による十分条件)">
                <p><InlineMath math="R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]" /> を閉長方形とする。<InlineMath math="R" /> の各点で偏導関数 <InlineMath math="\partial f/\partial y" /> が存在し、ある定数 <InlineMath math="L" /> について <InlineMath math="R" /> 上で <InlineMath math="|\partial f/\partial y| \leq L" /> ならば、<InlineMath math="f" /> は <InlineMath math="R" /> 上で定数 <InlineMath math="L" /> の <InlineMath math="y" /> に関するリプシッツ条件をみたす。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(x, y_1), (x, y_2) \in R" /> とし、<InlineMath math="y_1 \neq y_2" /> とする。<InlineMath math="x" /> を固定すると、関数 <InlineMath math="y \mapsto f(x, y)" /> は <InlineMath math="y_1" /> と <InlineMath math="y_2" /> を結ぶ区間（<InlineMath math="[y_0 - b, y_0 + b]" /> に含まれる）で微分可能である。平均値の定理より、<InlineMath math="y_1" /> と <InlineMath math="y_2" /> の間のある <InlineMath math="\eta" /> について</p>
                <BlockMath math="f(x, y_1) - f(x, y_2) = \frac{\partial f}{\partial y}(x, \eta)\,(y_1 - y_2)" />
                <p className="mt-2">が成り立つ。<InlineMath math="(x, \eta) \in R" /> であるから <InlineMath math="|\partial f/\partial y(x, \eta)| \leq L" /> であり、<InlineMath math="|f(x, y_1) - f(x, y_2)| \leq L|y_1 - y_2|" /> を得る。<InlineMath math="y_1 = y_2" /> のときは両辺とも 0 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を使えば、リプシッツ定数は偏導関数の最大値として計算できます。
            </p>

            <ContentBox type="example" title="Example 2.2-3 (リプシッツ定数の計算)">
                <p>(1) <InlineMath math="f(x, y) = \sin y" /> では <InlineMath math="|\partial f/\partial y| = |\cos y| \leq 1" /> であるから、どの閉長方形の上でも <InlineMath math="L = 1" /> である。さらに平均値の定理の議論はどの <InlineMath math="x" />、<InlineMath math="y_1" />、<InlineMath math="y_2" /> でも使えるので、平面全体で <InlineMath math="L = 1" /> のリプシッツ条件をみたす。</p>
                <p className="mt-2">(2) <InlineMath math="f(x, y) = xy" /> を <InlineMath math="|x| \leq a" /> の範囲で考えると、<InlineMath math="|\partial f/\partial y| = |x| \leq a" /> であるから <InlineMath math="L = a" /> である。</p>

            </ContentBox>

            <p>
                Proposition 2.2-1 では偏導関数が有界であることを仮定しました。偏導関数が連続であれば、有界閉集合の上で最大値をとるので、この仮定は自動的にみたされます。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 2.2-1 (<InlineMath math="C^1" /> 級関数のリプシッツ性)</span>}>
                <p><InlineMath math="D" /> を平面の開集合とし、<InlineMath math="f" /> と <InlineMath math="\partial f/\partial y" /> が <InlineMath math="D" /> 上で連続であるとする。<InlineMath math="D" /> に含まれる任意の閉長方形 <InlineMath math="R" /> の上で、<InlineMath math="f" /> は <InlineMath math="\displaystyle L = \max_R |\partial f/\partial y|" /> を定数とする <InlineMath math="y" /> に関するリプシッツ条件をみたす。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉長方形 <InlineMath math="R" /> は有界閉集合であり、<InlineMath math="|\partial f/\partial y|" /> は <InlineMath math="R" /> 上で連続なので、最大値の定理（微分積分学）により最大値 <InlineMath math="L" /> をもつ。<InlineMath math="R" /> 上で <InlineMath math="|\partial f/\partial y| \leq L" /> であるから、Proposition 2.2-1 より <InlineMath math="f" /> は <InlineMath math="R" /> 上で定数 <InlineMath math="L" /> のリプシッツ条件をみたす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Example 2.2-1 で調べた <InlineMath math="y^2" /> に、この系を当てはめてみましょう。
            </p>

            <ContentBox type="example" title={<span>Example 2.2-4 (<InlineMath math="y^2" /> の局所的なリプシッツ性)</span>}>
                <p><InlineMath math="f(x, y) = y^2" /> は平面全体で <InlineMath math="C^1" /> 級である。閉長方形 <InlineMath math="R = [-a, a] \times [-b, b]" /> では <InlineMath math="|\partial f/\partial y| = 2|y| \leq 2b" /> であり、等号は <InlineMath math="y = \pm b" /> で成り立つので、Corollary 2.2-1 のリプシッツ定数は <InlineMath math="L = 2b" /> である。Example 2.2-1 (2) のように平面全体では条件をみたさなくても、閉長方形ごとには条件をみたしている。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リプシッツ条件と一意性の関係</h2>

            <p>
                リプシッツ条件をみたさない関数では、初期値問題の解がただ一つに決まらないことがあります。代表的な例を見ましょう。
            </p>

            <ContentBox type="example" title="Example 2.2-5 (一意性が破れる例)">
                <p><InlineMath math="f(x, y) = y^{1/3}" />（実数の3乗根）とし、初期値問題 <InlineMath math="y' = y^{1/3}" />、<InlineMath math="y(0) = 0" /> を考える。</p>
                <p className="mt-2">(1) <InlineMath math="y = 0" /> は解である。</p>
                <p className="mt-2">(2) <InlineMath math="\phi(x) = (2x/3)^{3/2}" />（<InlineMath math="x \geq 0" />）、<InlineMath math="\phi(x) = 0" />（<InlineMath math="x < 0" />）も解である。実際、<InlineMath math="x > 0" /> では</p>
                <BlockMath math="\phi'(x) = \frac{3}{2}\left(\frac{2x}{3}\right)^{1/2} \cdot \frac{2}{3} = \left(\frac{2x}{3}\right)^{1/2} = \phi(x)^{1/3}" />
                <p className="mt-2">であり、<InlineMath math="x = 0" /> での右微分係数も <InlineMath math="\displaystyle \lim_{x \to +0}(2x/3)^{3/2}/x = 0" /> となるので、<InlineMath math="\phi" /> は <InlineMath math="\mathbb{R}" /> 上で微分可能で方程式をみたす。</p>
                <p className="mt-2">さらに任意の <InlineMath math="c \geq 0" /> について、<InlineMath math="\phi(x - c)" /> も解であり、解は無数にある。このとき <InlineMath math="f" /> は原点を含むどの長方形でもリプシッツ条件をみたさない。実際 <InlineMath math="y \neq 0" /> について</p>
                <BlockMath math="\frac{|f(x, y) - f(x, 0)|}{|y - 0|} = |y|^{-2/3}" />
                <p className="mt-2">であり、<InlineMath math="y \to 0" /> でこの比は限りなく大きくなる。</p>

            </ContentBox>

            <p>
                Example 2.2-5 の解は、<InlineMath math="y = 0" /> に「いつまでもとどまる」ことも「好きなときに離れる」こともできます。リプシッツ条件はこのような振る舞いを禁じる条件だと考えられます。
            </p>

            <ContentBox type="remark" title="リプシッツ条件の直観的な意味">
                <p>方程式 <InlineMath math="y' = f(x, y)" /> は、平面の各点に傾き <InlineMath math="f(x, y)" /> の小さな線分を描いた「傾きの場」と考えられます。リプシッツ条件は、同じ <InlineMath math="x" /> で <InlineMath math="y" /> を少しずらしたとき傾きも少ししか変わらない、という条件です。このとき二つの解の差は、たかだか指数関数的にしか広がらず、最初に一致していれば離れることができません。§2.3 では、グロンウォールの不等式を使ってこの直観を一意性定理として証明します。<InlineMath math="y^{1/3}" /> は <InlineMath math="y = 0" /> で傾きの変化が無限に急になるので、この議論が成り立ちません。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「リプシッツ条件」について見てきました。最後に、要点をまとめておきます。次の §2.3 では「ピカール＝リンデレーフの定理」を扱います。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="f" /> が <InlineMath math="|f(x, y_1) - f(x, y_2)| \leq L|y_1 - y_2|" /> をみたすとき、<InlineMath math="y" /> に関するリプシッツ条件をみたすという。</li>
                    <li>閉長方形上で <InlineMath math="|\partial f/\partial y| \leq L" /> ならば、定数 <InlineMath math="L" /> のリプシッツ条件をみたす（Proposition 2.2-1）。</li>
                    <li><InlineMath math="f" /> と <InlineMath math="\partial f/\partial y" /> が連続ならば、領域内の各閉長方形の上でリプシッツ条件をみたす（Corollary 2.2-1）。</li>
                    <li><InlineMath math="y' = y^{1/3}" />、<InlineMath math="y(0) = 0" /> のようにリプシッツ条件が成り立たないと、解が一意に定まらないことがある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
