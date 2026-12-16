import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function MultivariableLimitContinuity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                ここまで1変数関数の理論を <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法で厳密に展開してきました。
                本章からは舞台を<strong>多変数関数</strong>に移します。
                多変数の極限は、1変数とは本質的に異なる困難を含んでいます。
                1変数では <InlineMath math="x \to a" /> のアプローチは左右2方向だけですが、
                2変数では<strong>あらゆる方向・あらゆる経路</strong>から <InlineMath math="(x, y) \to (a, b)" /> に近づけるため、
                極限の存在は格段に厳しい条件になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多変数関数の極限</h2>

            <p>
                1変数では、点 <InlineMath math="a" /> に左右から近づく道は2通りしかありませんでした。2変数になると、点に近づく道は平面上で無数にあり、どの道に沿って近づいても同じ値に収束することが必要になります。この要請を、<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法によって次のように定式化します。
            </p>

            <ContentBox type="definition" title={<span>Definition 4.1-1 (2変数関数の極限：<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> による定義)</span>}>
                <p className="leading-relaxed">
                    2変数関数 <InlineMath math="f(x, y)" /> が点 <InlineMath math="(a, b)" /> の近くで定義されているとする。
                    このとき、
                </p>
                <BlockMath math="\lim_{(x,y) \to (a,b)} f(x,y) = L" />
                <p className="leading-relaxed">
                    であるとは、次の条件が成り立つことをいう：
                </p>
                <BlockMath math="\begin{aligned} \forall \varepsilon > 0, \; \exists \delta > 0 \; \text{ s.t. } \; 0 < \sqrt{(x-a)^2 + (y-b)^2} < \delta & \\ \implies |f(x,y) - L| &< \varepsilon \end{aligned}" />
                <p className="leading-relaxed mt-2">
                    すなわち、点 <InlineMath math="(x, y)" /> が <InlineMath math="(a, b)" /> を中心とする半径 <InlineMath math="\delta" /> の<b>開円板</b>の中にある限り
                    （ただし中心自身を除く）、<InlineMath math="f(x, y)" /> は <InlineMath math="L" /> から <InlineMath math="\varepsilon" /> 以内に収まる、ということである。
                </p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.1-1 (極限の <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> による証明)</span>}>
                <p><InlineMath math="\displaystyle \lim_{(x,y) \to (0,0)}\dfrac{x^2y}{x^2 + y^2} = 0" /> を示す。<InlineMath math="x^2 \leq x^2 + y^2" /> より <InlineMath math="\left|\dfrac{x^2y}{x^2 + y^2}\right| \leq |y| \leq \sqrt{x^2 + y^2}" /> である。<InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="\delta = \varepsilon" /> とおくと、<InlineMath math="0 < \sqrt{x^2 + y^2} < \delta" /> ならば <InlineMath math="\left|\dfrac{x^2y}{x^2 + y^2} - 0\right| < \varepsilon" /> となる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (極座標による極限の評価)">
                <p><InlineMath math="\displaystyle \lim_{(x,y) \to (0,0)}\dfrac{x^3 + y^3}{x^2 + y^2} = 0" /> を示す。<InlineMath math="x = r\cos\theta" />、<InlineMath math="y = r\sin\theta" />（<InlineMath math="r = \sqrt{x^2 + y^2}" />）とおくと、<InlineMath math="\dfrac{x^3 + y^3}{x^2 + y^2} = r(\cos^3\theta + \sin^3\theta)" /> であり、<InlineMath math="|\cos^3\theta + \sin^3\theta| \leq 2" /> であるから、絶対値は <InlineMath math="2r" /> 以下である。これは角度 <InlineMath math="\theta" /> によらないので、<InlineMath math="r \to 0" /> のとき <InlineMath math="0" /> に収束する。</p>
            </ContentBox>

            <p>
                1変数の場合との最も重要な違いは、<InlineMath math="|x - a| < \delta" /> という「区間」が、
                <InlineMath math="\sqrt{(x-a)^2 + (y-b)^2} < \delta" /> という「円板」に置き換わっている点です。
                この違いが、多変数の極限を1変数よりもはるかに難しいものにしています。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1変数との本質的な違い</h2>

            <ContentBox type="remark" title="多変数極限は「あらゆる経路」で一致する必要がある">
                <p className="leading-relaxed">
                    1変数関数では、左極限と右極限が一致すれば極限が存在しました。
                    しかし2変数では、<InlineMath math="(x, y) \to (a, b)" /> への近づき方は無数にあります。
                </p>
                <ul className="list-disc pl-6 space-y-1 mt-2">
                    <li><InlineMath math="x" /> 軸に沿って（<InlineMath math="y = b" /> を固定して <InlineMath math="x \to a" />）</li>
                    <li><InlineMath math="y" /> 軸に沿って（<InlineMath math="x = a" /> を固定して <InlineMath math="y \to b" />）</li>
                    <li>直線 <InlineMath math="y - b = m(x - a)" /> に沿って</li>
                    <li>放物線 <InlineMath math="y - b = (x - a)^2" /> のような曲線に沿って</li>
                    <li>渦巻き状の経路に沿って</li>
                </ul>
                <p className="leading-relaxed mt-2">
                    極限が存在するとは、<strong>これらすべての経路で極限値が同じ <InlineMath math="L" /> に収束する</strong>ことを意味します。
                    言い換えれば、たった1つでも異なる値に収束する経路があれば、多変数極限は存在しません。
                </p>
                <p className="leading-relaxed mt-2">
                    このため、「極限が存在しない」ことを示すには2つの異なる経路で異なる値を得れば十分ですが、
                    「極限が存在する」ことを示すにはすべての経路で一致することを <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> で直接証明する必要があります。
                </p>
            </ContentBox>

            <p>
                この観察を命題の形に整理しておきます。「極限が存在しない」ことを示す最も基本的な方法を与えます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (経路による極限の非存在の判定)">
                <p><InlineMath math="(a, b)" /> に近づく2つの経路 <InlineMath math="C_1, C_2" />（それぞれ <InlineMath math="(a, b)" /> を端点にもつ曲線で、<InlineMath math="(a, b)" /> 自身は含まない）に沿って <InlineMath math="f" /> の極限をとったとき、極限値が異なる、またはどちらかが存在しないならば、<InlineMath math="\displaystyle \lim_{(x,y) \to (a,b)} f(x,y)" /> は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \lim_{(x,y) \to (a,b)} f(x,y) = L" /> が存在すると仮定する。任意の <InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="\delta > 0" /> が存在して、<InlineMath math="0 < \sqrt{(x-a)^2 + (y-b)^2} < \delta" /> ならば <InlineMath math="|f(x,y) - L| < \varepsilon" /> となる。経路 <InlineMath math="C_i" /> 上で <InlineMath math="(a, b)" /> に十分近い点は、この条件をみたすので <InlineMath math="|f - L| < \varepsilon" /> である。したがって、どちらの経路に沿っても極限値は <InlineMath math="L" /> に等しく、異なる極限値をもつことはない。これは仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<><InlineMath math="f(x,y)=\dfrac{xy}{x^2+y^2}" /> の原点での極限。原点に近づく直線によって、極限値が <InlineMath math="0" />、<InlineMath math="\tfrac{1}{2}" />、<InlineMath math="-\tfrac{1}{2}" /> と異なる。</>}>
                <Fig4_1_1 />
            </Figure>

            <p>
                では、「あらゆる経路で同じ値」という強い条件が実際に破れる例を見てみましょう。
                次の例は、多変数極限の存在を誤って判断してしまう典型的な落とし穴です。
            </p>


            <ContentBox type="example" title="Example 4.1-3 (直線極限が存在するが多変数極限が存在しない例)">
                <p className="leading-relaxed">
                    次の関数を考える。
                </p>
                <BlockMath math="f(x, y) = \frac{xy}{x^2 + y^2} \quad ((x, y) \neq (0, 0))" />
                <p className="leading-relaxed">
                    <InlineMath math="(x, y) \to (0, 0)" /> における極限が存在するかを調べる。
                </p>
                <p className="leading-relaxed mt-2">
                    <strong>x 軸に沿ったアプローチ（<InlineMath math="y = 0" />）：</strong>
                </p>
                <BlockMath math="f(x, 0) = \frac{x \cdot 0}{x^2 + 0^2} = 0 \to 0" />
                <p className="leading-relaxed mt-2">
                    <strong>y 軸に沿ったアプローチ（<InlineMath math="x = 0" />）：</strong>
                </p>
                <BlockMath math="f(0, y) = \frac{0 \cdot y}{0^2 + y^2} = 0 \to 0" />
                <p className="leading-relaxed mt-2">
                    <strong>直線 <InlineMath math="y = x" /> に沿ったアプローチ：</strong>
                </p>
                <BlockMath math="f(x, x) = \frac{x \cdot x}{x^2 + x^2} = \frac{x^2}{2x^2} = \frac{1}{2}" />
                <p className="leading-relaxed mt-2">
                    x 軸・y 軸方向では <InlineMath math="0" /> に近づくが、直線 <InlineMath math="y = x" /> に沿うと <InlineMath math="\frac{1}{2}" /> に近づく。
                    異なる経路で異なる極限値が得られたため、<InlineMath math="\displaystyle \lim_{(x,y)\to(0,0)} f(x,y)" /> は<strong>存在しない</strong>。
                </p>
                <p className="leading-relaxed mt-2">
                    この例は、「座標軸方向の極限を調べただけでは不十分」という教訓を与えてくれる。
                </p>
            </ContentBox>

            <p>
                軸方向だけでなく、あらゆる直線上で極限が一致しても、まだ極限が存在するとは限りません。次の例では、直線に沿った極限はすべて <InlineMath math="0" /> ですが、放物線に沿うと異なる値が得られます。
            </p>

            <ContentBox type="example" title="Example 4.1-4 (すべての直線に沿って極限が存在するが極限は存在しない例)">
                <p><InlineMath math="f(x,y) = \dfrac{xy^2}{x^2 + y^4}" /> <InlineMath math="((x,y) \neq (0,0))" /> を考える。直線 <InlineMath math="x = my" /> に沿っては <InlineMath math="f(my, y) = \dfrac{my^3}{m^2y^2 + y^4} = \dfrac{my}{m^2 + y^2} \to 0" />（<InlineMath math="m \neq 0" />）、軸 <InlineMath math="x = 0" /> および <InlineMath math="y = 0" /> に沿っては <InlineMath math="f \equiv 0" /> である。一方、放物線 <InlineMath math="x = y^2" /> に沿うと <InlineMath math="f(y^2, y) = \dfrac{y^4}{2y^4} = \dfrac{1}{2}" /> であるから、Proposition 4.1-1 より <InlineMath math="\displaystyle \lim_{(x,y) \to (0,0)} f" /> は存在しない。</p>
            </ContentBox>

            <p>
                極限の概念が定まったところで、連続性の定義に進みましょう。
                1変数と同様に、「極限値と関数値が一致する」ことが連続性です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続性の定義</h2>

            <p>
                極限の定義が用意できたので、1変数と同様に、極限値と関数値の一致として連続性を定めます。
            </p>

            <ContentBox type="definition" title="Definition 4.1-2 (多変数関数の連続性)">
                <p className="leading-relaxed">
                    2変数関数 <InlineMath math="f(x, y)" /> が点 <InlineMath math="(a, b)" /> で<b>連続</b>であるとは、
                </p>
                <BlockMath math="\lim_{(x,y) \to (a,b)} f(x,y) = f(a,b)" />
                <p className="leading-relaxed">
                    が成り立つことをいう。すなわち、<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> の言葉で書けば：
                </p>
                <BlockMath math="\begin{aligned} \forall \varepsilon > 0, \; \exists \delta > 0 \; \text{ s.t. } \; \sqrt{(x-a)^2 + (y-b)^2} < \delta & \\ \implies |f(x,y) - f(a,b)| &< \varepsilon \end{aligned}" />
                <p className="leading-relaxed mt-2">
                    （極限の定義とは異なり、<InlineMath math="(x, y) = (a, b)" /> を除外する必要はない。）
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-5 (連続性の判定)">
                <p><InlineMath math="f(x,y) = \dfrac{x^2y}{x^2 + y^2}" /> <InlineMath math="((x,y) \neq (0,0))" />、<InlineMath math="f(0,0) = 0" /> は、Example 4.1-1 より <InlineMath math="\displaystyle \lim_{(x,y) \to (0,0)} f = 0 = f(0,0)" /> なので原点で連続である。一方 <InlineMath math="g(x,y) = \dfrac{xy}{x^2 + y^2}" /> <InlineMath math="((x,y) \neq (0,0))" />、<InlineMath math="g(0,0) = 0" /> では、直線 <InlineMath math="y = x" /> に沿って <InlineMath math="g = \dfrac{1}{2}" /> であり、極限が存在しないので原点で連続でない。</p>
            </ContentBox>

            <p>
                1変数の場合と同じく、連続関数の和・積・商・合成は連続になります。これにより、初等関数の組み合わせでできる多変数関数の連続性は、定義に戻らずに確認できます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (多変数連続関数の演算と合成)">
                <p><InlineMath math="f, g" /> が <InlineMath math="(a, b)" /> で連続ならば、<InlineMath math="f \pm g" />、<InlineMath math="fg" />、<InlineMath math="g(a, b) \neq 0" /> のとき <InlineMath math="\dfrac{f}{g}" /> は <InlineMath math="(a, b)" /> で連続である。また、<InlineMath math="\varphi" /> が <InlineMath math="f(a, b)" /> で連続な1変数関数ならば、<InlineMath math="\varphi \circ f" /> は <InlineMath math="(a, b)" /> で連続である。さらに、<InlineMath math="(x, y) \mapsto x" />、<InlineMath math="(x, y) \mapsto y" /> は連続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>座標関数について、<InlineMath math="|x - a| \leq \sqrt{(x - a)^2 + (y - b)^2}" /> であるから、<InlineMath math="\delta = \varepsilon" /> とすれば連続性の条件が成り立つ。<InlineMath math="y" /> も同様である。</p>
                <p className="mt-2">和・積・商の連続性は、Theorem 1.2-2 の証明と同じである。そこで用いたのは絶対値の三角不等式と、<InlineMath math="\varepsilon" /> の分配、および有界性（積の場合は <InlineMath math="|g(x,y)| < |g(a,b)| + 1" />、商の場合は <InlineMath math="|g(x,y)| > \dfrac{|g(a,b)|}{2}" /> が <InlineMath math="(a, b)" /> の近傍で成り立つこと）だけであり、<InlineMath math="|x - a| < \delta" /> を <InlineMath math="\sqrt{(x - a)^2 + (y - b)^2} < \delta" /> に置き換えればそのまま成り立つ。</p>
                <p className="mt-2">合成の連続性については、<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="\varphi" /> の <InlineMath math="f(a,b)" /> での連続性から <InlineMath math="\eta > 0" /> をとる。次に <InlineMath math="f" /> の <InlineMath math="(a,b)" /> での連続性から、この <InlineMath math="\eta" /> に対する <InlineMath math="\delta > 0" /> をとると、<InlineMath math="\sqrt{(x-a)^2 + (y-b)^2} < \delta" /> ならば <InlineMath math="|f(x,y) - f(a,b)| < \eta" />、したがって <InlineMath math="|\varphi(f(x,y)) - \varphi(f(a,b))| < \varepsilon" /> となる（Proposition 1.3-1 の合成の証明と同じ）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を使うと、具体的な関数の連続性は、構成要素の連続性から機械的に導けます。
            </p>

            <ContentBox type="example" title="Example 4.1-6 (連続性を段階的に確認する)">
                <p><InlineMath math="f(x,y) = \dfrac{\sin(xy)}{1 + x^2 + y^2}" /> は <InlineMath math="\mathbb{R}^2" /> 上で連続である。座標関数 <InlineMath math="x, y" /> が連続であるから、積 <InlineMath math="xy" /> は連続であり、<InlineMath math="\sin" /> が連続であるから合成 <InlineMath math="\sin(xy)" /> は連続である。分母 <InlineMath math="1 + x^2 + y^2" /> は連続で常に <InlineMath math="1" /> 以上であるから、商も連続である。</p>
            </ContentBox>



            <p className="leading-relaxed">
                この節で扱った「多変数関数の極限と連続性」の内容を、次にまとめます。続く §4.2 では「偏微分と方向微分」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多変数関数の極限は、1変数の「<InlineMath math="|x - a| < \delta" />」を「<InlineMath math="\sqrt{(x-a)^2+(y-b)^2} < \delta" /> （円板）」に拡張したものである。</li>
                    <li>多変数極限が存在するには、<strong>あらゆる経路</strong>で同じ極限値に収束する必要がある。</li>
                    <li>座標軸上や一部の直線での極限が一致しても、他の経路で異なる値をとれば極限は存在しない。</li>
                    <li>連続性は「極限値 = 関数値」であり、1変数と同じ構造だが、極限の条件がはるかに強い。</li>
                    <li>2つの経路で異なる極限値が得られれば多変数の極限は存在しない（Proposition 4.1-1）。連続関数の和・積・商・合成は、1変数と同じ議論で連続になる（Proposition 4.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
