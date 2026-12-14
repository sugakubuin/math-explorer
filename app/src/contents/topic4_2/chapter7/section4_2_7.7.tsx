import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_7_2 } from '../figures/Figures';

export default function GammaFunctionViaProducts() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">階乗を複素数へ拡張したガンマ関数は、無限積の理論の最良の応用例です。本節では積表示を定義とし、関数等式、相反公式、積分表示を順に導きます。</p>

            <p className="leading-relaxed">はじめに積の形で定義するので、収束と零点の様子はこれまでの理論からすぐにわかります。そのうえで、関数が満たす等式を順に導き、最後に積分による表示と一致することを確かめます。扱う等式は、解析数論や確率論でも頻繁に使われるものです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">階乗 <InlineMath math="n!" /> は自然数でしか定義されていません。これを複素数の関数に広げる方法は無数にありますが、自然な条件を満たすものがガンマ関数です。零点の列から積を作る方法で定義します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">積表示による定義</h2>
            <p className="leading-relaxed"><InlineMath math="\displaystyle \sum 1/n^2 < \infty" /> なので、<InlineMath math="\displaystyle \prod(1 + z/n)e^{-z/n}" /> は非正の整数を零点とする整関数です。</p>

            <ContentBox type="definition" title="Definition 7.7-1 (ガンマ関数)">
                <p>オイラー定数 <InlineMath math="\displaystyle \gamma = \lim(1 + 1/2 + \cdots + 1/n - \log n)" /> を用いて</p>
                <BlockMath math="\frac{1}{\Gamma(z)} = z e^{\gamma z}\prod_{n=1}^\infty\left(1 + \frac{z}{n}\right)e^{-z/n}" />
                <p>により<b>ガンマ関数（gamma function）</b> <InlineMath math="\Gamma(z)" /> を定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.7-1 (定義からわかること)">
                <p>右辺は整関数なので、<InlineMath math="\Gamma" /> は零点をもたない有理型関数で、極は <InlineMath math="0, -1, -2, \ldots" /> にあり、すべて1位である。</p>
            </ContentBox>
            <p className="leading-relaxed">部分積を計算すると、ガウスの公式が現れます。</p>

            <ContentBox type="theorem" title="Theorem 7.7-1 (ガウスの公式と関数等式)">
                <p>非正の整数でない <InlineMath math="z" /> に対して次が成り立つ。</p>
                <BlockMath math="\Gamma(z) = \lim_{n\to\infty}\frac{n!\,n^z}{z(z+1)\cdots(z+n)}" />
                <p>また</p>
                <BlockMath math="\Gamma(1) = 1" />
                <p>で、次の関数等式が成り立つ。</p>
                <BlockMath math="\Gamma(z+1) = z\,\Gamma(z)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>部分積は</p>
                <BlockMath math="ze^{z(\gamma - 1 - \cdots - 1/n)}\cdot\frac{(z+1)\cdots(z+n)}{n!}" />
                <p>で、<InlineMath math="\displaystyle \gamma - \sum_{k \le n}1/k = -\log n + o(1)" /> より第1式を得る。<InlineMath math="z = 1" /> では <InlineMath math="n!\,n/(n+1)! \to 1" /> である。ガウスの公式で <InlineMath math="z" /> を <InlineMath math="z+1" /> にすると、前の式の <InlineMath math="nz/(z+n+1)" /> 倍となり、極限で <InlineMath math="z\Gamma(z)" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">とくに <InlineMath math="\Gamma(n+1) = n!" /> です。正弦の積と組み合わせると、左右対称な公式が得られます。</p>

            <ContentBox type="theorem" title="Theorem 7.7-2 (相反公式)">
                <p>整数でない <InlineMath math="z" /> に対して次が成り立つ。</p>
                <BlockMath math="\Gamma(z)\,\Gamma(1-z) = \frac{\pi}{\sin\pi z}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Gamma(1-z) = -z\Gamma(-z)" /> である。定義より</p>
                <BlockMath math="\frac{1}{\Gamma(z)\Gamma(-z)} = -z^2\prod_{n=1}^\infty\left(1 - \frac{z^2}{n^2}\right)" />
                <p>となる。Theorem 7.4-2 より右辺は <InlineMath math="-z\sin(\pi z)/\pi" /> である。<InlineMath math="-z" /> で割ると結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">特殊値と留数が直ちにわかります。</p>

            <ContentBox type="example" title="Example 7.7-2 (特殊値と留数)">
                <p><InlineMath math="z = 1/2" /> とすると <InlineMath math="\Gamma(1/2)^2 = \pi" /> で、<InlineMath math="\Gamma(1/2) = \sqrt\pi" /> である。関数等式より <InlineMath math="\Gamma(z) = \Gamma(z+n+1)/(z(z+1)\cdots(z+n))" /> なので、<InlineMath math="z = -n" /> の留数は <InlineMath math="(-1)^n/n!" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.7-1" caption={<>実軸上のガンマ関数。</>}>
                <Fig7_7_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">積表示からは零点と極の位置、関数等式、相反公式が読み取れました。実際の計算や応用では、積分の形の表示もよく使われます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">積分表示と倍数公式</h2>
            <p className="leading-relaxed">右半平面では、よく知られた積分で表されます。</p>

            <ContentBox type="theorem" title="Theorem 7.7-3 (オイラーの積分表示)">
                <p><InlineMath math="\mathrm{Re}\,z > 0" /> で次が成り立つ。</p>
                <BlockMath math="\Gamma(z) = \int_0^\infty t^{z-1}e^{-t}\,dt" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>部分積分を <InlineMath math="n" /> 回行うと</p>
                <BlockMath math="\int_0^n\left(1 - \frac{t}{n}\right)^n t^{z-1}\,dt = \frac{n!\,n^z}{z(z+1)\cdots(z+n)}" />
                <p>となる。右辺は Theorem 7.7-1 より <InlineMath math="\Gamma(z)" /> に収束する。左辺については、<InlineMath math="0 \le t \le n" /> で</p>
                <BlockMath math="0 \le e^{-t} - \left(1 - \frac tn\right)^n \le \frac{t^2e^{-t}}{n}" />
                <p>が成り立つので、積分との差は <InlineMath math="\displaystyle \frac1n\int_0^\infty t^{\mathrm{Re}\,z+1}e^{-t}dt" /> と尾部の和で抑えられ、<InlineMath math="0" /> に近づく。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後に、2倍の変数の公式を示します。</p>

            <ContentBox type="theorem" title="Theorem 7.7-4 (ルジャンドルの倍数公式)">
                <p>次の等式が成り立つ。</p>
                <BlockMath math="\Gamma(z)\,\Gamma\!\left(z + \tfrac12\right) = 2^{1-2z}\sqrt{\pi}\,\Gamma(2z)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積表示の対数微分をもう一度微分すると</p>
                <BlockMath math="\frac{d}{dz}\frac{\Gamma'}{\Gamma}(z) = \sum_{n=0}^\infty\frac{1}{(z+n)^2}" />
                <p>である。左辺の関数の対数に適用すると、<InlineMath math="z + n" /> と <InlineMath math="z + 1/2 + n" /> の和は <InlineMath math="\displaystyle 4\sum_m (2z+m)^{-2}" /> となり、<InlineMath math="\log\Gamma(2z)" /> の2階微分と一致する。よって比は <InlineMath math="e^{a + bz}" /> である。<InlineMath math="z = 1/2" /> と <InlineMath math="z = 1" /> の値 <InlineMath math="\Gamma(1/2)\Gamma(1) = \sqrt\pi" />、<InlineMath math="\Gamma(1)\Gamma(3/2) = \sqrt\pi/2" /> から <InlineMath math="a, b" /> が定まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">関数等式だけではガンマ関数は決まりません。周期 <InlineMath math="1" /> の関数を掛けても同じ等式を満たすからです。</p>

            <ContentBox type="example" title="Example 7.7-3 (一意性には条件が必要)">
                <p><InlineMath math="G(z) = \Gamma(z)(1 + \sin 2\pi z/2)" /> も <InlineMath math="G(z+1) = zG(z)" /> と <InlineMath math="G(1) = 1" /> を満たす。したがって、<InlineMath math="\Gamma" /> を特徴づけるには条件を追加する必要がある。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="位数と零点">
                <p><InlineMath math="1/\Gamma(z)" /> は位数 <InlineMath math="1" /> の整関数ですが、<InlineMath math="M(r)" /> はおよそ <InlineMath math="e^{r\log r}" /> で、<InlineMath math="e^{cr}" /> より速く増大します。零点の収束指数が <InlineMath math="1" /> で、<InlineMath math="\displaystyle \sum 1/n" /> が発散する境目の場合にあたります。ガンマ関数の漸近的な大きさは、スターリングの公式で表されます。なお、正の実軸で <InlineMath math="\log G" /> が凸という条件を加えると、Example 7.7-3 の自由度はなくなり <InlineMath math="\Gamma" /> だけが残ります（ボーア＝モレルップの定理）。</p>
            </ContentBox>
            <p className="leading-relaxed">ガンマ関数は、積、極限、積分という複数の表示をもち、目的に応じて使い分けます。零点をもたないという性質や、整数に並ぶ極は、積の表示から最も読み取りやすいものです。次章では、値分布の話題に進みます。</p>

            <ContentBox type="note" title="§7.7 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\Gamma" /> は無限積で定義され、零点がなく非正の整数に1位の極をもつ（Definition 7.7-1）。</li>
                    <li><InlineMath math="\Gamma(z+1) = z\Gamma(z)" /> と <InlineMath math="\Gamma(z)\Gamma(1-z) = \pi/\sin\pi z" /> が成り立つ（Theorem 7.7-1、Theorem 7.7-2）。</li>
                    <li>右半平面で積分表示をもつ（Theorem 7.7-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
