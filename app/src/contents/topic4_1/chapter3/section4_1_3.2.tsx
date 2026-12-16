import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OperatorNorm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節で、有界作用素は <InlineMath math="\|Tx\| \le C\|x\|" /> を満たすことを見ました。このような定数 <InlineMath math="C" /> のうち最小のものが、作用素の大きさになります。本節では、有界作用素全体がノルム空間になり、値の空間が完備ならバナッハ空間になることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">作用素ノルム</h2>
            <p className="leading-relaxed">作用素の大きさは、ベクトルを最大で何倍に引き伸ばすかで測ります。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (作用素ノルム)">
                <p><InlineMath math="X" /> から <InlineMath math="Y" /> への有界線形作用素全体を <InlineMath math="B(X,Y)" />（<InlineMath math="\mathcal{L}(X,Y)" /> とも書く）とし、<InlineMath math="B(X,X)" /> を <InlineMath math="B(X)" /> と書く。<InlineMath math="T \in B(X,Y)" /> の<b>作用素ノルム（operator norm）</b>を</p>
                <BlockMath math="\|T\| = \sup_{x \ne 0} \frac{\|Tx\|}{\|x\|}" />
                <p>と定める。<InlineMath math="X = \{0\}" /> のときは <InlineMath math="\|T\| = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (対角作用素)">
                <p>有界数列 <InlineMath math="a = (a_n)" /> に対し <InlineMath math="D_a x = (a_n x_n)" /> を <InlineMath math="\ell^2" /> 上で定める。<InlineMath math="\|D_a x\|_2 \le \|a\|_\infty \|x\|_2" /> より <InlineMath math="\|D_a\| \le \|a\|_\infty" /> である。また <InlineMath math="\|D_a e_n\|_2 = |a_n|" /> なので <InlineMath math="\displaystyle \|D_a\| \ge \sup_n |a_n|" /> となる。したがって <InlineMath math="\|D_a\| = \|a\|_\infty" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">定義の上限は、単位球や単位球面の上で計算してもかまいません。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (作用素ノルムの表示)">
                <p><InlineMath math="X \ne \{0\}" /> と <InlineMath math="T \in B(X,Y)" /> に対して、次が成り立つ。</p>
                <BlockMath math="\|T\| = \sup_{\|x\| = 1}\|Tx\| = \sup_{\|x\| \le 1}\|Tx\|" />
                <p>また <InlineMath math="\|T\|" /> は <InlineMath math="\|Tx\| \le C\|x\|" /> がすべての <InlineMath math="x" /> で成り立つ最小の <InlineMath math="C" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>斉次性より <InlineMath math="\|Tx\|/\|x\| = \|T(x/\|x\|)\|" /> なので、第1の上限は <InlineMath math="\|T\|" /> に等しい。<InlineMath math="0 < \|x\| \le 1" /> ならば <InlineMath math="\|Tx\| \le \|Tx\|/\|x\|" /> なので、第2の上限は <InlineMath math="\|T\|" /> 以下であり、球面は球に含まれるので <InlineMath math="\|T\|" /> 以上である。最後の主張は上限の定義そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">上限は、達成されるとは限りません。</p>

            <ContentBox type="example" title="Example 3.2-2 (達成されないノルム)">
                <p><InlineMath math="a_n = 1 - 1/n" /> の対角作用素は <InlineMath math="\|D_a\| = 1" /> である。しかし <InlineMath math="x \ne 0" /> ならば <InlineMath math="\displaystyle \|D_a x\|_2^2 = \sum a_n^2 |x_n|^2 < \|x\|_2^2" /> なので、<InlineMath math="\|D_a x\| = \|x\|" /> となる <InlineMath math="x \ne 0" /> はない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">作用素の空間と積</h2>
            <p className="leading-relaxed">作用素どうしは和とスカラー倍ができるので、<InlineMath math="B(X,Y)" /> はベクトル空間です。作用素ノルムはこの上のノルムになります。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (作用素の空間の完備性)">
                <p><InlineMath math="B(X,Y)" /> は作用素ノルムに関してノルム空間である。<InlineMath math="Y" /> がバナッハ空間ならば、<InlineMath math="B(X,Y)" /> もバナッハ空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正定値性と斉次性は定義から従う。三角不等式は <InlineMath math="\|(S+T)x\| \le (\|S\| + \|T\|)\|x\|" /> による。</p>
                <p><InlineMath math="Y" /> を完備とし、<InlineMath math="(T_n)" /> を <InlineMath math="B(X,Y)" /> のコーシー列とする。<InlineMath math="\|T_m x - T_n x\| \le \|T_m - T_n\|\,\|x\|" /> より <InlineMath math="(T_n x)" /> は収束するので、<InlineMath math="\displaystyle Tx = \lim T_n x" /> とおく。<InlineMath math="T" /> は線形である。<InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="m,n \ge N" /> で <InlineMath math="\|T_m - T_n\| \le \varepsilon" /> とする。<InlineMath math="\|x\| \le 1" /> のとき <InlineMath math="\|T_m x - T_n x\| \le \varepsilon" /> で <InlineMath math="m \to \infty" /> とすると <InlineMath math="\|Tx - T_n x\| \le \varepsilon" /> となる。よって <InlineMath math="T - T_n" /> は有界で <InlineMath math="T \in B(X,Y)" /> であり、<InlineMath math="\|T - T_n\| \le \varepsilon" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">とくに <InlineMath math="Y = \mathbb{K}" /> とすると、有界線形汎関数の空間 <InlineMath math="X^* = B(X, \mathbb{K})" /> は、<InlineMath math="X" /> が完備でなくてもバナッハ空間です。これは Chapter 5 の主役になります。合成については次の評価が基本です。</p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (合成のノルム)">
                <p><InlineMath math="S \in B(Y,Z)" />、<InlineMath math="T \in B(X,Y)" /> に対して <InlineMath math="ST \in B(X,Z)" /> であり、次が成り立つ。</p>
                <BlockMath math="\|ST\| \le \|S\|\,\|T\|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|STx\| \le \|S\|\,\|Tx\| \le \|S\|\,\|T\|\,\|x\|" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この不等式は、等号になるとは限りません。</p>

            <ContentBox type="example" title="Example 3.2-3 (不等号が真になる例)">
                <p><InlineMath math="\mathbb{K}^2" /> の行列 <InlineMath math="N" /> を <InlineMath math="N(x_1, x_2) = (x_2, 0)" /> で定めると <InlineMath math="\|N\| = 1" /> だが、<InlineMath math="N^2 = 0" /> なので <InlineMath math="\|N^2\| = 0 < \|N\|^2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ノイマン級数</h2>
            <p className="leading-relaxed"><InlineMath math="B(X)" /> では積と極限が使えるので、べき級数が定義できます。最も重要なのが等比級数です。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (ノイマン級数)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="T \in B(X)" /> を <InlineMath math="\|T\| < 1" /> とする。このとき <InlineMath math="I - T" /> は全単射で、逆作用素は有界であり、</p>
                <BlockMath math="(I - T)^{-1} = \sum_{n=0}^\infty T^n" />
                <p>が成り立つ。また</p>
                <BlockMath math="\|(I - T)^{-1}\| \le 1/(1 - \|T\|)" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|T^n\| \le \|T\|^n" /> なので級数は絶対収束し、<InlineMath math="B(X)" /> の完備性（Theorem 3.2-1、Theorem 2.1-1）から <InlineMath math="\displaystyle S = \sum T^n" /> が定まる。部分和 <InlineMath math="S_N" /> は</p>
                <BlockMath math="(I - T)S_N = S_N(I - T) = I - T^{N+1}" />
                <p>を満たし、<InlineMath math="\|T^{N+1}\| \to 0" /> である。<InlineMath math="N \to \infty" /> とすると <InlineMath math="(I-T)S = S(I-T) = I" /> となる。ノルムの評価は <InlineMath math="\displaystyle \sum \|T\|^n = 1/(1 - \|T\|)" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理から、可逆性が小さな摂動（せつどう）で失われないことがわかります。</p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (可逆作用素の全体は開集合)">
                <p><InlineMath math="X, Y" /> をバナッハ空間とする。全単射で逆も有界な <InlineMath math="T \in B(X,Y)" /> 全体は、<InlineMath math="B(X,Y)" /> の開集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> がそのような作用素で <InlineMath math="\|S - T\| < 1/\|T^{-1}\|" /> とする。<InlineMath math="S = T(I - T^{-1}(T - S))" /> であり、<InlineMath math="\|T^{-1}(T - S)\| < 1" /> なので、Theorem 3.2-2 より括弧の中は有界な逆をもつ。したがって <InlineMath math="S" /> も有界な逆をもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この系は、後の章で何度も使います。</p>

            <ContentBox type="remark" title="摂動論の出発点">
                <p>Corollary 3.2-1 は、解ける方程式を少し変えてもやはり解ける、という安定性を述べています。Chapter 10 のスペクトル理論では、この事実がスペクトルが閉集合であることの証明になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>作用素ノルムは <InlineMath math="\|Tx\| \le C\|x\|" /> の最小の定数である（Proposition 3.2-1）。</li>
                    <li><InlineMath math="Y" /> が完備なら <InlineMath math="B(X,Y)" /> はバナッハ空間である（Theorem 3.2-1）。</li>
                    <li>合成は <InlineMath math="\|ST\| \le \|S\|\,\|T\|" /> を満たす。</li>
                    <li><InlineMath math="\|T\| < 1" /> なら <InlineMath math="I - T" /> はノイマン級数で逆がとれる（Theorem 3.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
