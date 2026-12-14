import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_5_2 } from '../figures/Figures';

export default function DistributionsAndFrobenius() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ベクトル場は各点に1本の直線を指定し、積分曲線がそれに接しました。各点に <InlineMath math="k" /> 次元の平面を指定した場合、それに接する <InlineMath math="k" /> 次元の図形はいつも存在するでしょうか。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">各点で1本の直線を指定した場合は、常微分方程式を解けば接する曲線が得られました。次元が2以上になると、方程式が互いに矛盾することがあり、必ずしも解けません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">接分布と包合性</h2>

            <ContentBox type="definition" title="Definition 4.5-1 (接分布)">
                <p>各点 <InlineMath math="p" /> に <InlineMath math="k" /> 次元部分空間 <InlineMath math="D_p \subset T_pM" /> を対応させ、局所的に滑らかなベクトル場 <InlineMath math="X_1, \ldots, X_k" /> で張られるものを、階数 <InlineMath math="k" /> の<b>接分布（distribution）</b>という。<InlineMath math="X_p \in D_p" /> となるベクトル場を <InlineMath math="D" /> の切断という。任意の2つの切断の括弧積が再び切断であるとき、<InlineMath math="D" /> は<b>包合的（involutive）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (接触分布)">
                <p><InlineMath math="\mathbb{R}^3" /> で <InlineMath math="X = \partial/\partial x" />、<InlineMath math="Y = \partial/\partial y + x\,\partial/\partial z" /> が張る分布を考える。<InlineMath math="[X,Y] = \partial/\partial z" /> は <InlineMath math="X, Y" /> の1次結合でないので、包合的でない。</p>
            </ContentBox>
            <p className="leading-relaxed">包合性は、分布に接するベクトル場どうしの括弧積が、再び分布に接するという条件です。流れを順にたどって作る小さな回路が、分布の外にはみ出さないことを意味します。</p>

            <p className="leading-relaxed">次に、分布に接する図形を定めます。</p>

            <ContentBox type="definition" title="Definition 4.5-2 (積分多様体と完全積分可能性)">
                <p>単射なはめ込みで置かれた多様体 <InlineMath math="N \subset M" /> が、各点で <InlineMath math="T_pN = D_p" /> を満たすとき、<InlineMath math="D" /> の<b>積分多様体（integral manifold）</b>という。各点の近くの局所座標で、<InlineMath math="D" /> が <InlineMath math="\partial/\partial x^1, \ldots, \partial/\partial x^k" /> で張られるとき、<InlineMath math="D" /> は<b>完全積分可能（completely integrable）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-2 (球面の族)">
                <p><InlineMath math="\mathbb{R}^3 \setminus \{0\}" /> で、<InlineMath math="D_p" /> を位置ベクトルに直交する平面とする。原点中心の球面が積分多様体で、球座標の角の2方向が <InlineMath math="D" /> を張るので、完全積分可能である。</p>
            </ContentBox>

            <Figure label="Figure 4.5-1" caption={<>球面の族と分布。</>}>
                <Fig4_5_2 />
            </Figure>
            <p className="leading-relaxed">完全積分可能ならば、各点を通る積分多様体が <InlineMath math="x^{k+1}, \ldots, x^n" /> を定数とした面として得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">接触分布の例では、どんなに小さな範囲でも、接する曲面が存在しません。2方向の運動を組み合わせると、分布の外の方向にも進めてしまうからです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">フロベニウスの定理</h2>

            <ContentBox type="theorem" title="Theorem 4.5-1 (フロベニウスの定理)">
                <p>接分布 <InlineMath math="D" /> が完全積分可能であることは、包合的であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>完全積分可能とする。切断は <InlineMath math="\partial_1, \ldots, \partial_k" /> の関数係数の1次結合で、括弧積もそうなるので包合的である。逆に包合的とする。点の近くで <InlineMath math="D" /> を張る <InlineMath math="X_i" /> をとり、座標の順番を入れ替えると、<InlineMath math="X_i" /> の第 <InlineMath math="1" /> から第 <InlineMath math="k" /> 成分の行列は正則としてよい。その逆行列を掛けて、<InlineMath math="D" /> を張る場</p>
                <BlockMath math="Y_i = \frac{\partial}{\partial x^i} + \sum_{j>k}b_{ij}\frac{\partial}{\partial x^j}" />
                <p>を得る。<InlineMath math="[Y_i,Y_l]" /> の第 <InlineMath math="1" /> から第 <InlineMath math="k" /> 成分は <InlineMath math="0" /> である。包合性より <InlineMath math="\displaystyle [Y_i,Y_l] = \sum_mc_mY_m" /> と書け、第 <InlineMath math="m" /> 成分を比べると <InlineMath math="c_m = 0" /> である。よって <InlineMath math="Y_i" /> は可換で、Corollary 4.4-1 より <InlineMath math="Y_i = \partial/\partial y^i" /> となる座標がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理の価値は、接する図形が存在するかという問題が、括弧積の計算という代数的な条件で判定できる点にあります。条件の確認は、微分するだけで済みます。</p>
            <p className="leading-relaxed">偏微分方程式の例では、混合偏微分が一致するという条件が、包合性の言い換えになります。微積分でのおなじみの条件が、幾何的な意味をもっていたのです。</p>

            <p className="leading-relaxed">積分可能性は、偏微分方程式の可解条件として現れます。</p>

            <ContentBox type="example" title="Example 4.5-3 (全微分方程式)">
                <p>関数 <InlineMath math="z = u(x,y)" /> で <InlineMath math="u_x = a(x,y,z)" />、<InlineMath math="u_y = b(x,y,z)" /> を満たすものを考える。グラフは <InlineMath math="\partial_x + a\,\partial_z" /> と <InlineMath math="\partial_y + b\,\partial_z" /> が張る分布の積分多様体である。包合性の条件は</p>
                <BlockMath math="\begin{aligned} &\partial_xb + a\,\partial_zb \\ &\quad = \partial_ya + b\,\partial_za \end{aligned}" />
                <p>で、これは <InlineMath math="u_{xy} = u_{yx}" /> という整合条件にほかならない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="葉層構造">
                <p>完全積分可能な分布があると、多様体は積分多様体の族に層状に分解されます。これを葉層構造といい、各層を葉といいます。トーラス上の傾きが無理数の直線の族では、各葉が全体で稠密になります。葉は部分多様体とは限らないので、定義でははめ込みを使いました。</p>
            </ContentBox>
            <p className="leading-relaxed">本章では、ベクトル場とそれが生む構造を調べました。次章では、ベクトルを測る側の対象である余接ベクトルと微分形式に移ります。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>接分布は、各点の接空間の部分空間を滑らかに指定したものである（Definition 4.5-1）。</li>
                    <li>積分多様体が座標面として現れるとき、完全積分可能という（Definition 4.5-2）。</li>
                    <li>完全積分可能性は、括弧積で閉じること（包合性）と同値である（Theorem 4.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
