import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OrthogonalPolynomialsGeneralTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">内積を1つ定めると、多項式 <InlineMath math="1, x, x^2, \dots" /> を直交化して、直交多項式の列が得られます。どの重みから出発しても、直交多項式は隣り合う3つの間の漸化式を満たします。この一般論を先に整理します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">直交という考えは、有限次元の内積空間のものと同じです。関数どうしの内積を、重みを掛けた積分で定めます。重みは、区間のどの部分を重視するかを決めるものだと考えてください。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">直交多項式</h2>

            <ContentBox type="definition" title="Definition 4.1-1 (直交多項式系)">
                <p><InlineMath math="I = (a,b)" /> を区間、<InlineMath math="w" /> を <InlineMath math="I" /> 上の正の関数で、すべての <InlineMath math="n" /> について <InlineMath math="\displaystyle \int_I|x|^nw\,dx < \infty" /> とする。<InlineMath math="w" /> を<b>重み関数</b>といい、内積を次で定める。</p>
                <BlockMath math="\langle f, g\rangle = \int_If(x)\,g(x)\,w(x)\,dx" />
                <p>各 <InlineMath math="p_n" /> が <InlineMath math="n" /> 次の多項式で、<InlineMath math="m \ne n" /> なら <InlineMath math="\langle p_m, p_n\rangle = 0" /> である列 <InlineMath math="\{p_n\}" /> を<b>直交多項式系</b>という。<InlineMath math="h_n = \langle p_n, p_n\rangle" /> とおく。最高次の係数が <InlineMath math="1" /> の多項式を<b>モニック</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.1-1 (区間 <InlineMath math="(-1,1)" />、重み <InlineMath math="1" />)</span>}>
                <p><InlineMath math="1, x, x^2" /> を順に直交化すると、モニックな直交多項式 <InlineMath math="1" />、<InlineMath math="x" />、<InlineMath math="x^2 - 1/3" /> が得られる。これは定数倍を除いてルジャンドル多項式である。</p>
            </ContentBox>
            <p className="leading-relaxed">直交化の手順は、いつでも実行できます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (存在と一意性)">
                <p>各重み関数に対し、モニックな直交多項式系はただ1つ存在する。<InlineMath math="p_n" /> は、<InlineMath math="n" /> 次未満のすべての多項式と直交する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>グラム・シュミットの直交化により、<InlineMath math="\displaystyle p_n = x^n - \sum_{k<n}\bigl(\langle x^n, p_k\rangle/h_k\bigr)p_k" /> と帰納的に定めれば存在する。<InlineMath math="h_k > 0" /> は <InlineMath math="w > 0" /> による。<InlineMath math="p_0, \dots, p_{n-1}" /> は <InlineMath math="n" /> 次未満の多項式の基底なので、直交性が従う。<InlineMath math="p_n" /> と <InlineMath math="q_n" /> がともに条件を満たせば、差は <InlineMath math="n" /> 次未満で、自分自身と直交するから <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">存在の証明は、線形代数学のグラム・シュミットの方法そのものです。最高次の係数を <InlineMath math="1" /> にそろえることで、定数倍の自由度がなくなり、一意になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">三項間漸化式</h2>

            <ContentBox type="theorem" title="Theorem 4.1-2 (三項間漸化式)">
                <p>モニックな直交多項式は、<InlineMath math="p_{-1} = 0" />、<InlineMath math="p_0 = 1" /> として次を満たす。</p>
                <BlockMath math="p_{n+1} = (x-\alpha_n)\,p_n - \beta_n\,p_{n-1}" />
                <p>ここで係数は次の通りである。<InlineMath math="\beta_n" /> の式は <InlineMath math="n \ge 1" /> のもので、<InlineMath math="\beta_n > 0" /> となる。</p>
                <BlockMath math="\begin{aligned} \alpha_n &= \langle xp_n, p_n\rangle/h_n \\ \beta_n &= h_n/h_{n-1} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="xp_n - p_{n+1}" /> は高々 <InlineMath math="n" /> 次なので、<InlineMath math="\displaystyle \sum_{k\le n}c_kp_k" /> と書ける。内積をとると <InlineMath math="c_k = \langle xp_n, p_k\rangle/h_k = \langle p_n, xp_k\rangle/h_k" /> となる。<InlineMath math="k \le n-2" /> では <InlineMath math="xp_k" /> は <InlineMath math="n" /> 次未満なので <InlineMath math="c_k = 0" /> である。<InlineMath math="c_n = \alpha_n" /> である。また <InlineMath math="xp_{n-1} = p_n + (\text{低次の項})" /> より、<InlineMath math="c_{n-1} = h_n/h_{n-1}" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">漸化式から、直交多項式の部分和の核を閉じた形で書けます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-3 (クリストッフェル＝ダルブーの公式)">
                <p><InlineMath math="x \ne y" /> のとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\sum_{k=0}^n\frac{p_k(x)\,p_k(y)}{h_k} \\ &= \frac{p_{n+1}(x)p_n(y) - p_n(x)p_{n+1}(y)}{h_n\,(x-y)} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D_k = p_{k+1}(x)p_k(y) - p_k(x)p_{k+1}(y)" /> とおく。漸化式を代入すると <InlineMath math="D_k = (x-y)p_k(x)p_k(y) + \beta_kD_{k-1}" /> である。<InlineMath math="h_k" /> で割り、<InlineMath math="\beta_k/h_k = 1/h_{k-1}" /> を使うと</p>
                <BlockMath math="\frac{D_k}{h_k} - \frac{D_{k-1}}{h_{k-1}} = (x-y)\,\frac{p_k(x)p_k(y)}{h_k}" />
                <p>となる。<InlineMath math="D_{-1} = 0" /> なので、<InlineMath math="k = 0" /> から <InlineMath math="n" /> まで加えればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ふつうの直交化では、新しいベクトルを作るのに、それ以前のすべてを使います。直交多項式では直前の2つだけで足ります。<InlineMath math="x" /> を掛ける操作が、内積に関して対称であることが理由です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ファヴァールの定理</h2>
            <p className="leading-relaxed">逆に、この形の漸化式で定まる多項式の列は、何らかの内積に関する直交多項式になります。</p>

            <ContentBox type="theorem" title="Theorem 4.1-4 (ファヴァールの定理)">
                <p>実数列 <InlineMath math="\{\alpha_n\}" /> と正の数列 <InlineMath math="\{\beta_n\}" /> に対し、<InlineMath math="\{p_n\}" /> を Theorem 4.1-2 の漸化式で定める。</p>
                <p>(1) 多項式の空間の線形汎関数 <InlineMath math="L" /> で、<InlineMath math="L(1) = 1" />、<InlineMath math="m \ne n" /> なら <InlineMath math="L(p_mp_n) = 0" />、<InlineMath math="L(p_n^2) = \beta_1\cdots\beta_n" /> となるものがある。</p>
                <p>(2) <InlineMath math="\mathbb{R}" /> 上の確率測度 <InlineMath math="\mu" /> で、すべての多項式 <InlineMath math="f" /> について <InlineMath math="L(f) = \int f\,d\mu" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\{p_n\}" /> は多項式の基底なので、<InlineMath math="L(1) = 1" />、<InlineMath math="L(p_n) = 0" />（<InlineMath math="n \ge 1" />）で <InlineMath math="L" /> が定まる。<InlineMath math="xp_n = p_{n+1} + \alpha_np_n + \beta_np_{n-1}" /> を使う帰納法により、<InlineMath math="m < n" /> なら <InlineMath math="L(x^mp_n) = 0" />、また <InlineMath math="L(x^np_n) = \beta_nL(x^{n-1}p_{n-1})" /> を得る。これから直交性とノルムの式が従う。特に <InlineMath math="f \ne 0" /> なら <InlineMath math="L(f^2) > 0" /> である。</p>
                <p>(2) を示す。<InlineMath math="\varphi_n = p_n/\sqrt{L(p_n^2)}" />（<InlineMath math="n < N" />）を基底として、「<InlineMath math="x" /> を掛けて <InlineMath math="N" /> 次以上の成分を捨てる」写像の行列を <InlineMath math="J_N" /> とする。<InlineMath math="J_N" /> は実対称な三重対角行列である。<InlineMath math="e" /> を <InlineMath math="\varphi_0 = 1" /> の座標ベクトルとする。<InlineMath math="a < N" /> ならば <InlineMath math="J_N^ae" /> は <InlineMath math="x^a" /> の座標なので、<InlineMath math="k \le 2N-1" /> で次が成り立つ。</p>
                <BlockMath math="e^{\mathsf{T}}J_N^k\,e = L(x^k)" />
                <p><InlineMath math="J_N" /> を直交行列で対角化し、固有値を <InlineMath math="t_1 \le \cdots \le t_N" />、<InlineMath math="e" /> の各固有方向の成分の2乗を <InlineMath math="w_j" /> とすると、<InlineMath math="\displaystyle \sum w_j = 1" /> である。区間 <InlineMath math="(0,1)" /> を長さ <InlineMath math="w_j" /> の小区間に順に分け、<InlineMath math="j" /> 番目で値 <InlineMath math="t_j" /> をとる非減少関数を <InlineMath math="X_N" /> とすると、次を得る。</p>
                <BlockMath math="\int_0^1X_N(u)^k\,du = L(x^k)" />
                <p>単調性から <InlineMath math="X_N(u)^2 \le L(x^2)/\min\{u, 1-u\}" /> なので、対角線論法により、すべての有理数で収束する部分列がとれる。単調性より、この部分列はほとんどすべての <InlineMath math="u" /> で非減少関数 <InlineMath math="X" /> に収束する。さらに <InlineMath math="|X_N^k| > R" /> の部分の積分は <InlineMath math="L(x^{2k})/R" /> 以下なので、優収束定理と合わせて <InlineMath math="\int X_N^k \to \int X^k" /> となる。よって <InlineMath math="\mu(B)" /> を <InlineMath math="X(u) \in B" /> となる <InlineMath math="u" /> の集合の長さと定めれば、<InlineMath math="\int x^k\,d\mu = L(x^k)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">よく知られた例で、係数と測度の対応を確かめます。</p>

            <ContentBox type="example" title="Example 4.1-2 (チェビシェフ型の係数)">
                <p><InlineMath math="\alpha_n = 0" />、<InlineMath math="\beta_1 = 1/2" />、<InlineMath math="\beta_n = 1/4" />（<InlineMath math="n \ge 2" />）とすると、<InlineMath math="p_n = 2^{1-n}T_n" />（<InlineMath math="n \ge 1" />）となる。ここで <InlineMath math="T_n(\cos\theta) = \cos n\theta" /> である。測度は <InlineMath math="dx/(\pi\sqrt{1-x^2})" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">漸化式の係数は、多項式の列の情報をすべてもっています。数値計算で直交多項式の値を求めるときも、定義の直交化ではなく、漸化式を使うのが標準的です。</p>
            <p className="leading-relaxed">係数がわかれば、列全体が復元できます。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ヤコビ行列とスペクトル">
                <p>漸化式は、直交多項式を基底にとると、<InlineMath math="x" /> を掛ける作用素が三重対角行列になることを意味します。この行列をヤコビ行列といいます。直交測度はヤコビ行列のスペクトル測度にあたり、直交多項式の理論は自己共役作用素のスペクトル理論の最も具体的なモデルになっています。</p>
            </ContentBox>
            <p className="leading-relaxed">本節の性質は、重みによらず成り立つ一般論でした。次節では、重みを具体的に選んで、よく使われる4種類の多項式を調べます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>重みを定めると、モニックな直交多項式系がただ1つ定まる（Definition 4.1-1、Theorem 4.1-1）。</li>
                    <li>直交多項式は三項間漸化式を満たし、核は閉じた形で書ける（Theorem 4.1-2、Theorem 4.1-3）。</li>
                    <li>正の係数をもつ漸化式は、必ず直交多項式を定める（Theorem 4.1-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
