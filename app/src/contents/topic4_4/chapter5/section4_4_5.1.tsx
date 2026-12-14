import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function BesselDefinitionAndGeneratingFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">円や円柱の形をした領域で波動方程式や熱方程式を解くと、半径方向にベッセル関数が現れます。本節では、ベッセル関数を級数で定義し、基本的な性質と母関数を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">極座標でラプラシアンを書き、変数を分離すると、半径の方向には係数が定数でない方程式が残ります。三角関数では解けないこの方程式のために、新しい関数の族を用意します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ベッセルの方程式</h2>

            <ContentBox type="definition" title="Definition 5.1-1 (ベッセル関数)">
                <p>次の方程式を、次数 <InlineMath math="\nu" /> の<b>ベッセルの微分方程式</b>という。</p>
                <BlockMath math="z^2y'' + zy' + (z^2-\nu^2)\,y = 0" />
                <p>次の関数を<b>第1種ベッセル関数</b>といい、<InlineMath math="J_\nu" /> と書く。<InlineMath math="1/\Gamma" /> は非正整数で <InlineMath math="0" /> と解釈する。ベッセル関数と、その仲間の関数をまとめて<b>円柱関数</b>という。</p>
                <BlockMath math="J_\nu(z) = \sum_{m=0}^\infty \frac{(-1)^m}{m!\,\Gamma(m+\nu+1)} \left(\frac z2\right)^{2m+\nu}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (0次と1次)">
                <p>最初の数項は次のようになる。<InlineMath math="J_0" /> は偶関数、<InlineMath math="J_1" /> は奇関数である。</p>
                <BlockMath math="\begin{aligned} J_0(z) &= 1 - \frac{z^2}{4} + \frac{z^4}{64} - \cdots \\ J_1(z) &= \frac z2 - \frac{z^3}{16} + \frac{z^5}{384} - \cdots \end{aligned}" />
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>ベッセル関数 <InlineMath math="J_0" />、<InlineMath math="J_1" />。</>}>
                <Fig5_1_1 />
            </Figure>
            <p className="leading-relaxed">この級数は、べき関数 <InlineMath math="z^\nu" /> を除けば全平面で収束します。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (方程式を満たすこと)">
                <p><InlineMath math="J_\nu" /> はベッセルの微分方程式を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>係数を <InlineMath math="c_m" /> とすると <InlineMath math="c_m/c_{m-1} = -1/(4m(m+\nu))" /> で、級数 <InlineMath math="\displaystyle \sum c_mz^{2m}" /> は整関数である。<InlineMath math="\theta = z\,d/dz" /> とおくと <InlineMath math="(\theta^2-\nu^2)z^{2m+\nu} = 4m(m+\nu)z^{2m+\nu}" /> なので、<InlineMath math="(\theta^2-\nu^2)J_\nu = -z^2J_\nu" /> となる。これが方程式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">方程式は <InlineMath math="\nu" /> を <InlineMath math="-\nu" /> に変えても同じなので、<InlineMath math="J_{-\nu}" /> も解です。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (独立性)">
                <p><InlineMath math="J_\nu" /> と <InlineMath math="J_{-\nu}" /> のロンスキアンは次の通りである。よって <InlineMath math="\nu" /> が整数でなければ、2つは解の基底になる。</p>
                <BlockMath math="W(J_\nu, J_{-\nu}) = -\frac{2\sin\nu\pi}{\pi z}" />
                <p>整数 <InlineMath math="n" /> に対しては、次が成り立つ。</p>
                <BlockMath math="J_{-n} = (-1)^nJ_n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>アーベルの公式より <InlineMath math="W = C/z" /> である。<InlineMath math="\nu" /> が整数でないとき、先頭の項 <InlineMath math="(z/2)^{\pm\nu}/\Gamma(1\pm\nu)" /> から <InlineMath math="C = -2\nu/(\Gamma(1+\nu)\Gamma(1-\nu))" /> となる。相反公式（Theorem 1.4-1）で整理すればよい。整数の場合は、<InlineMath math="J_{-n}" /> の級数で <InlineMath math="m < n" /> の項が消えるので、<InlineMath math="m = k+n" /> と置き換えると <InlineMath math="(-1)^nJ_n" /> になる。整数の <InlineMath math="\nu" /> でのロンスキアンは、<InlineMath math="\nu" /> についての連続性による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">原点の近くでは、<InlineMath math="J_\nu" /> はべき関数 <InlineMath math="z^\nu" /> の定数倍のようにふるまい、<InlineMath math="J_{-\nu}" /> は <InlineMath math="z^{-\nu}" /> の定数倍のようにふるまいます。次数が整数のときはこの2つが比例してしまうので、別の解が必要になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">母関数</h2>
            <p className="leading-relaxed">整数次のベッセル関数は、1つの指数関数の展開にまとめて現れます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-3 (母関数)">
                <p><InlineMath math="t \ne 0" /> のとき、次が成り立つ。</p>
                <BlockMath math="\exp\left(\frac z2\left(t - \frac1t\right)\right) = \sum_{n=-\infty}^\infty J_n(z)\,t^n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺は <InlineMath math="e^{zt/2}" /> と <InlineMath math="e^{-z/(2t)}" /> の積で、2つの展開は絶対収束するから、積を並べ替えてよい。<InlineMath math="n \ge 0" /> の <InlineMath math="t^n" /> の係数は、第1の因子の <InlineMath math="n+m" /> 次と第2の因子の <InlineMath math="m" /> 次の項を集めたもので、<InlineMath math="J_n" /> の級数になる。左辺は <InlineMath math="t" /> を <InlineMath math="-1/t" /> に変えても不変なので、<InlineMath math="t^{-n}" /> の係数は <InlineMath math="(-1)^nJ_n = J_{-n}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">単位円周上に制限すると、フーリエ級数になります。</p>

            <ContentBox type="corollary" title="Corollary 5.1-1 (ヤコビ＝アンガー展開)">
                <p>実数 <InlineMath math="\theta" /> に対し、次が成り立つ。</p>
                <BlockMath math="e^{iz\sin\theta} = \sum_{n=-\infty}^\infty J_n(z)\,e^{in\theta}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>母関数で <InlineMath math="t = e^{i\theta}" /> とすると、<InlineMath math="(t - 1/t)/2 = i\sin\theta" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">実部と虚部に分けた形も、よく使われます。</p>

            <ContentBox type="example" title="Example 5.1-2 (実部と虚部)">
                <p><InlineMath math="J_{-n} = (-1)^nJ_n" /> を使って実部と虚部に分けると、次を得る。第1式で <InlineMath math="\theta = 0" /> とすると <InlineMath math="\displaystyle 1 = J_0 + 2\sum_{k\ge1}J_{2k}" /> となる。</p>
                <BlockMath math="\begin{aligned} \cos(z\sin\theta) &= J_0 + 2\sum_{k=1}^\infty J_{2k}\cos 2k\theta \\ \sin(z\sin\theta) &= 2\sum_{k=0}^\infty J_{2k+1}\sin(2k+1)\theta \end{aligned}" />
            </ContentBox>
            <p className="leading-relaxed">母関数は、整数次の関数をまとめて扱う道具です。両辺を <InlineMath math="z" /> や <InlineMath math="t" /> で微分すれば漸化式が得られ、指数法則を使えば加法定理が得られます。個々の級数を操作するより、ずっと簡潔に計算できます。</p>
            <p className="leading-relaxed">応用の場面では、信号の変調や波の回折の計算に、この展開がそのまま使われます。どの次数の成分がどれだけ含まれるかが、ベッセル関数の値で決まるのです。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="周波数変調">
                <p>信号 <InlineMath math="\cos(\omega t + z\sin\mu t)" /> は、FM 放送などで使う周波数変調の波です。ヤコビ＝アンガー展開により、この波は周波数 <InlineMath math="\omega + n\mu" /> の成分の和に分解でき、各成分の振幅は <InlineMath math="J_n(z)" /> になります。変調の深さ <InlineMath math="z" /> によって、搬送波の成分が消えることもあります。</p>
            </ContentBox>
            <p className="leading-relaxed">ベッセル関数は、初等関数ではありませんが、三角関数とよく似た役割を果たします。次節では、漸化式と積分表示を使って、その性質をさらに詳しく調べます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第1種ベッセル関数は、ベッセルの方程式の原点で扱いやすい解である（Definition 5.1-1、Theorem 5.1-1）。</li>
                    <li>次数が整数でなければ <InlineMath math="J_{\pm\nu}" /> が基底になる（Theorem 5.1-2）。</li>
                    <li>整数次の <InlineMath math="J_n" /> は母関数 <InlineMath math="e^{z(t-1/t)/2}" /> の係数である（Theorem 5.1-3、Corollary 5.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
