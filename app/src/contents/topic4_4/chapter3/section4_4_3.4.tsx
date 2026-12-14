import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HypergeometricTransformations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">同じ超幾何関数が、異なる変数やパラメータをもつ級数で何通りにも表せます。こうした変換公式を使うと、収束の速い表示への書き換えや、特異点の近くでのふるまいの計算ができます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">変換公式の証明には、積分表示で変数を置換する方法と、微分方程式の解の性質を使う方法があります。後者では、原点で正則で、値が <InlineMath math="1" /> になる解がただ1つであることが鍵になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラー変換とパフ変換</h2>

            <ContentBox type="theorem" title="Theorem 3.4-1 (パフとオイラーの変換)">
                <p><InlineMath math="c" /> は非正整数でないとする。<InlineMath math="z" /> が <InlineMath math="0" /> の近くにあるとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} F(a,b;c;z) &= (1-z)^{-a} \\ &\quad\times F\left(a,c-b;c;\frac{z}{z-1}\right) \\ F(a,b;c;z) &= (1-z)^{c-a-b} \\ &\quad\times F(c-a,c-b;c;z) \end{aligned}" />
                <p>上を<b>パフ変換</b>、下を<b>オイラー変換</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Re}\,c > \mathrm{Re}\,b > 0" /> のとき、積分表示（Theorem 3.2-1）で <InlineMath math="t = 1-s" /> とおく。次の等式により、第1式を得る。</p>
                <BlockMath math="1 - z(1-s) = (1-z)\left(1 - \frac{z}{z-1}\,s\right)" />
                <p>一般のパラメータでは、一致の定理による。第2式は、第1式の右辺に、<InlineMath math="a" /> と <InlineMath math="b" /> の対称性を使ってもう一度パフ変換を適用すると得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">既知の関数で、変換を確かめます。</p>

            <ContentBox type="example" title="Example 3.4-1 (対数関数の確認)">
                <p><InlineMath math="a = b = 1" />、<InlineMath math="c = 2" /> のとき、パフ変換の右辺は <InlineMath math="(1-z)^{-1}F(1,1;2;w)" />、<InlineMath math="w = z/(z-1)" /> である。<InlineMath math="F(1,1;2;w) = -\log(1-w)/w" /> を代入すると、左辺の <InlineMath math="-\log(1-z)/z" /> に戻る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">たとえばパフの変換は、変数 <InlineMath math="z" /> を <InlineMath math="z/(z-1)" /> に取り替えます。<InlineMath math="z" /> が負の大きな値でも、新しい変数は <InlineMath math="1" /> より小さくなるので、級数で値を計算できる範囲が広がります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">クンマーの24個の解</h2>
            <p className="leading-relaxed">Theorem 3.3-2 の2種類の変換は、まとめて数えることができます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (クンマーの24個の解)">
                <p>パラメータが一般のとき、超幾何微分方程式は、<InlineMath math="(\text{べき関数}) \times F" /> の形の解の表示を24個もつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>特異点 <InlineMath math="0, 1, \infty" /> を並べ替える一次分数変換は6個あり、変数は <InlineMath math="z" />、<InlineMath math="1-z" />、<InlineMath math="1/z" />、<InlineMath math="1/(1-z)" />、<InlineMath math="z/(z-1)" />、<InlineMath math="1-1/z" /> である。各変数について、Theorem 3.3-3 の構成で、<InlineMath math="0" /> に移る点と <InlineMath math="1" /> に移る点の指数をそれぞれ2通りに選べる。合計は <InlineMath math="6 \cdot 2 \cdot 2 = 24" /> 個である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">24個のうち、無限遠の近くで使う表示を挙げます。</p>

            <ContentBox type="example" title="Example 3.4-2 (無限遠の解)">
                <p><InlineMath math="a - b" /> が整数でないとき、<InlineMath math="z = \infty" /> の近くの解の基底の1つは次の関数である。もう1つは <InlineMath math="a" /> と <InlineMath math="b" /> を入れ替えて得られる。</p>
                <BlockMath math="z^{-a}\,F\left(a,\,a-c+1;\,a-b+1;\,\frac1z\right)" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">24個の表示は、6通りの一次分数変換と、指数の選び方を組み合わせたものです。すべてを覚える必要はありません。調べたい特異点の近くに適した表示を選べれば十分です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">接続公式と二次変換</h2>
            <p className="leading-relaxed">原点で定めた解を、<InlineMath math="z = 1" /> の近くの解の基底で表すのが接続公式です。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (接続公式)">
                <p><InlineMath math="c" /> は非正整数でなく、<InlineMath math="c-a-b" /> は整数でないとする。<InlineMath math="0 < z < 1" /> で次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &F(a,b;c;z) \\ &= A\,F(a,b;a+b-c+1;1-z) \\ &\quad + B\,(1-z)^{c-a-b} \\ &\quad\times F(c-a,c-b;c-a-b+1;1-z) \end{aligned}" />
                <p>係数は次の通りである。</p>
                <BlockMath math="\begin{aligned} A &= \frac{\Gamma(c)\Gamma(c-a-b)}{\Gamma(c-a)\Gamma(c-b)} \\ B &= \frac{\Gamma(c)\Gamma(a+b-c)}{\Gamma(a)\Gamma(b)} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w = 1-z" /> とおくと、方程式はパラメータ <InlineMath math="(a, b, a+b-c+1)" /> の超幾何方程式になる。Theorem 3.1-3 より右辺の2つの関数はその基底なので、係数 <InlineMath math="A" />、<InlineMath math="B" /> が存在する。<InlineMath math="A" />、<InlineMath math="B" /> は <InlineMath math="z = 1/2" /> でのロンスキアンの比で表せるから、パラメータについて有理型である。<InlineMath math="\mathrm{Re}(c-a-b) > 0" /> のとき <InlineMath math="z \to 1" /> とすると、第2項は消え、<InlineMath math="A = F(a,b;c;1)" /> である。<InlineMath math="\mathrm{Re}(c-a-b) < 0" /> のときは、両辺に <InlineMath math="(1-z)^{a+b-c}" /> を掛けてオイラー変換を使うと、<InlineMath math="B = F(c-a,c-b;c;1)" /> を得る。ガウスの和公式と一致の定理により結論が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">接続公式は、特異点の近くのふるまいを読み取るのに使えます。</p>

            <ContentBox type="example" title="Example 3.4-3 (特異点での増大)">
                <p><InlineMath math="\mathrm{Re}(c-a-b) < 0" /> ならば、<InlineMath math="z \to 1" /> の主要項は <InlineMath math="B(1-z)^{c-a-b}" /> である。たとえば <InlineMath math="a = b = 1" />、<InlineMath math="c = 3/2" /> では <InlineMath math="B = \pi/2" /> となる。</p>
                <BlockMath math="F\left(1,1;\tfrac32;z\right) \sim \frac{\pi}{2\sqrt{1-z}}" />
            </ContentBox>
            <p className="leading-relaxed">パラメータが特別な関係をもつと、変数の2次式への置き換えが可能になります。</p>

            <ContentBox type="theorem" title="Theorem 3.4-3 (二次変換)">
                <p><InlineMath math="a+b+\tfrac12" /> は非正整数でないとする。<InlineMath math="z" /> が <InlineMath math="0" /> の近くにあるとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &F\left(a,b;a+b+\tfrac12;4z(1-z)\right) \\ &= F\left(2a,2b;a+b+\tfrac12;z\right) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c = a+b+\tfrac12" />、<InlineMath math="w = 4z(1-z)" />、<InlineMath math="y(z) = u(w)" />（<InlineMath math="u" /> は左辺の超幾何関数）とおく。<InlineMath math="(1-2z)^2 = 1-w" /> を使って計算すると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &z(1-z)y'' + c(1-2z)y' - 4ab\,y \\ &= 4\bigl[w(1-w)u'' \\ &\quad + (c-(a+b+1)w)u' - ab\,u\bigr] \end{aligned}" />
                <p>右辺は <InlineMath math="0" /> である。左辺 <InlineMath math="= 0" /> はパラメータ <InlineMath math="(2a, 2b, c)" /> の超幾何方程式で、<InlineMath math="y" /> は原点で正則かつ <InlineMath math="y(0) = 1" /> である。このような解はただ1つなので、右辺の級数に一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">逆正弦関数の場合に、二次変換を確かめます。</p>

            <ContentBox type="example" title="Example 3.4-4 (倍角の公式)">
                <p><InlineMath math="a = b = 1/2" />、<InlineMath math="z = \sin^2\theta" /> とすると、<InlineMath math="4z(1-z) = \sin^22\theta" /> である。左辺は <InlineMath math="F(\tfrac12,\tfrac12;\tfrac32;\sin^22\theta) = 2\theta/\sin2\theta" />、右辺は <InlineMath math="F(1,1;\tfrac32;\sin^2\theta) = \theta/(\sin\theta\cos\theta)" /> で、両者は一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">二次変換は、どんなパラメータでも成り立つわけではありません。指数の差の間に特定の関係がある場合に限られます。その代わり、成り立つ場合には、楕円積分の計算などで強力な道具になります。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="算術幾何平均">
                <p>二次変換は、完全楕円積分の変数を取り替えるランデン変換を含みます。ガウスは、2つの数の相加平均と相乗平均を繰り返しとる算術幾何平均が、完全楕円積分の値を与えることを発見しました。収束が非常に速いため、円周率の高精度計算にも応用されています。</p>
            </ContentBox>
            <p className="leading-relaxed">本節の公式は、超幾何関数の値を別の場所の値に翻訳する辞書です。次節では、特異点を合流させて得られる別の関数の族を調べます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>パフ変換とオイラー変換は、変数とパラメータを取り替える（Theorem 3.4-1）。</li>
                    <li>一般のパラメータでは、24個の表示がある（Proposition 3.4-1）。</li>
                    <li>接続公式は <InlineMath math="z = 0" /> と <InlineMath math="z = 1" /> の解を結び、二次変換は特別なパラメータで成り立つ（Theorem 3.4-2、Theorem 3.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
