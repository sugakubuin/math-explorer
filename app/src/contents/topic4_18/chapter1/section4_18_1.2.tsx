import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4182 } from '../figures/Figures';

export default function TightnessAndProkhorov() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">極限の存在を示すとき、解析ではまず収束する部分列を取り出し、次に極限が一通りに決まることを確かめます。確率測度の列でも同じ方針が使えます。そのために、どのような列が収束部分列をもつのかを知る必要があります。</p>

            <p className="leading-relaxed">部分列がとれない典型的な原因は、質量が遠くへ逃げることです。<InlineMath math="\delta_n" /> の質量は右へ移動し続け、どの確率測度にも近づきません。そこで、質量がコンパクト集合の中にとどまるという条件を考えます。この条件が、部分列がとれることとちょうど対応するというのが、プロホロフの定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">緊密性</h2>

            <p className="leading-relaxed">実数上では、確率変数の族がタイトであることを、大きな値をとる確率が一様に小さいこととして定義しました。距離空間では、有界区間の役割をコンパクト集合が果たします。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (緊密性)">
                <p><InlineMath math="S" /> 上の確率測度の族 <InlineMath math="\Pi" /> が<b>緊密</b>（tight、タイト）であるとは、任意の <InlineMath math="\varepsilon > 0" /> に対してコンパクト集合 <InlineMath math="K" /> があり、すべての <InlineMath math="\mu \in \Pi" /> で <InlineMath math="\mu(K) > 1 - \varepsilon" /> となることをいう。<InlineMath math="\Pi" /> の任意の列が、ある確率測度に弱収束する部分列をもつとき、<InlineMath math="\Pi" /> は<b>相対コンパクト</b>（relatively compact）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (逃げる質量)">
                <p><InlineMath math="\mathbb{R}" /> 上の族 <InlineMath math="\{ \delta_n : n \geq 1 \}" /> は緊密でない。コンパクト集合 <InlineMath math="K" /> は有界だから、大きい <InlineMath math="n" /> で <InlineMath math="\delta_n(K) = 0" /> となる。一方 <InlineMath math="\{ \delta_{1/n} : n \geq 1 \}" /> は、すべて <InlineMath math="K = [0, 1]" /> に乗るので緊密である。</p>
            </ContentBox>

            <p className="leading-relaxed">ただ1つの確率測度が緊密かどうかも、自明ではありません。空間が完備で可分ならば、必ず緊密になります。このような距離空間をポーランド空間（Polish space）と呼びます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (1つの確率測度の緊密性)">
                <p><InlineMath math="S" /> が完備可分な距離空間ならば、<InlineMath math="S" /> 上の任意の確率測度 <InlineMath math="\mu" /> は緊密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{ x_i \}" /> を稠密な点列とする。各 <InlineMath math="k" /> で、半径 <InlineMath math="1/k" /> の閉球 <InlineMath math="\bar{B}(x_i, 1/k)" /> を <InlineMath math="i" /> について合わせると <InlineMath math="S" /> になる。よって <InlineMath math="N_k" /> を大きくとれば、最初の <InlineMath math="N_k" /> 個の和 <InlineMath math="C_k" /> は <InlineMath math="\mu(C_k) > 1 - \varepsilon 2^{-k}" /> を満たす。</p>
                <p className="mt-2"><InlineMath math="\displaystyle K = \bigcap_k C_k" /> は閉かつ全有界である。完備な空間の閉かつ全有界な集合はコンパクトである。また <InlineMath math="\displaystyle \mu(S \setminus K) \leq \sum_k \mu(S \setminus C_k) < \varepsilon" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束部分列の構成</h2>

            <p className="leading-relaxed">緊密な族から部分列を取り出すには、まずコンパクトな空間の場合を解決します。考え方は、空間の各点を記号の無限列で表し、記号の列の空間で測度の極限を作ることです。記号の列の空間では、最初の数文字を指定した集合が開かつ閉になり、扱いがとても簡単になります。</p>

            <ContentBox type="lemma" title="Lemma 1.2-1 (コンパクト距離空間の場合)">
                <p><InlineMath math="K" /> をコンパクト距離空間、<InlineMath math="\mu_n" /> を全質量が <InlineMath math="1" /> 以下のボレル測度とする。このとき部分列 <InlineMath math="(\mu_{n_j})" /> と有限なボレル測度 <InlineMath math="\mu" /> があり、すべての連続関数 <InlineMath math="f" /> で次が成り立つ。</p>
                <BlockMath math="\int f \, d\mu_{n_j} \to \int f \, d\mu" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="k" /> で、<InlineMath math="K" /> を直径 <InlineMath math="2/k" /> 以下の有限個のボレル集合 <InlineMath math="B_{k,1}, \ldots, B_{k,N_k}" /> に分割する。点 <InlineMath math="x" /> が第 <InlineMath math="k" /> 段で属する番号を並べて、写像 <InlineMath math="\displaystyle \varphi : K \to T = \prod_k \{ 1, \ldots, N_k \}" /> を作る。<InlineMath math="T" /> はチコノフの定理よりコンパクトで、<InlineMath math="\lambda_n = \mu_n \circ \varphi^{-1}" /> は <InlineMath math="T" /> 上の測度である。</p>
                <p className="mt-2">最初の有限個の座標を指定した集合を筒集合と呼ぶ。筒集合は可算個だから、対角線論法で、すべての筒集合 <InlineMath math="C" /> について <InlineMath math="\lambda_{n_j}(C)" /> が収束する部分列がとれる。極限を <InlineMath math="q(C)" /> とする。<InlineMath math="q" /> は筒集合の有限和の全体の上で有限加法的である。これらの集合は開かつコンパクトなので、そのうちの可算個の非交和が再びこの族に属するときは、空でないものは有限個である。よって <InlineMath math="q" /> は前測度で、ホップの拡張定理より <InlineMath math="T" /> 上の測度 <InlineMath math="\lambda" /> に拡張される。<InlineMath math="T" /> の連続関数は、有限個の座標だけに依存する関数で一様に近似できるので、<InlineMath math="\lambda_{n_j} \Rightarrow \lambda" /> の形の収束が成り立つ。</p>
                <p className="mt-2"><InlineMath math="Z" /> を <InlineMath math="\varphi(K)" /> の閉包とする。<InlineMath math="Z" /> と交わらない筒集合は <InlineMath math="\lambda_n" /> の測度が <InlineMath math="0" /> だから、<InlineMath math="\lambda(T \setminus Z) = 0" /> である。<InlineMath math="a \in Z" /> に対し、<InlineMath math="\varphi(x_m) \to a" /> となる <InlineMath math="x_m" /> をとると、大きい <InlineMath math="m" /> では最初の <InlineMath math="k" /> 文字が一致するので、<InlineMath math="x_m" /> はコーシー列になる。極限を <InlineMath math="\psi(a)" /> とおくと、<InlineMath math="\psi : Z \to K" /> は定義できて連続であり、<InlineMath math="\psi(\varphi(x)) = x" /> となる。</p>
                <p className="mt-2">連続関数 <InlineMath math="f" /> に対し、ティーツェの拡張定理で <InlineMath math="f \circ \psi" /> を <InlineMath math="T" /> 上の連続関数 <InlineMath math="g" /> に拡張する。<InlineMath math="g(\varphi(x)) = f(x)" /> だから</p>
                <BlockMath math="\int f \, d\mu_{n_j} = \int g \, d\lambda_{n_j} \to \int g \, d\lambda" />
                <p className="mt-2">である。<InlineMath math="\lambda" /> は <InlineMath math="Z" /> に乗るので、<InlineMath math="\mu = \lambda \circ \psi^{-1}" /> とおけば右辺は <InlineMath math="\displaystyle \int f \, d\mu" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>区間の点を2進の記号列で表す。最初の数文字の指定が、区間の小片に対応する。</>}>
                <Fig4182 />
            </Figure>

            <p className="leading-relaxed">一般の緊密な族では、大きなコンパクト集合に制限した測度に補題を適用し、集合を広げていきます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (プロホロフの定理（十分性）)">
                <p>距離空間 <InlineMath math="S" /> 上の確率測度の族 <InlineMath math="\Pi" /> が緊密ならば、<InlineMath math="\Pi" /> は相対コンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mu_n \in \Pi" /> とし、コンパクト集合の増大列 <InlineMath math="K_m" /> を <InlineMath math="\mu_n(K_m) > 1 - 1/m" /> となるようにとる。Lemma 1.2-1 を <InlineMath math="\mu_n" /> の <InlineMath math="K_m" /> への制限に用い、対角線論法を行うと、部分列 <InlineMath math="n_j" /> とすべての <InlineMath math="m" /> に対する極限 <InlineMath math="\nu_m" /> がとれる。</p>
                <p className="mt-2">非負の有界リプシッツ関数 <InlineMath math="g" /> について、<InlineMath math="K_m" /> 上の積分は <InlineMath math="K_{m+1}" /> 上の積分以下である。極限をとって Proposition 1.1-2 を使うと <InlineMath math="\nu_m \leq \nu_{m+1}" /> となる。そこで <InlineMath math="\displaystyle \mu(A) = \lim_m \nu_m(A)" /> とおくと、増大する測度の極限として <InlineMath math="\mu" /> は測度である。<InlineMath math="1 - 1/m \leq \nu_m(S) \leq 1" /> より <InlineMath math="\mu(S) = 1" /> である。</p>
                <p className="mt-2">有界連続関数 <InlineMath math="f" /> について、<InlineMath math="\displaystyle \int f \, d\mu_n" /> と <InlineMath math="K_m" /> 上の積分の差は <InlineMath math="\sup|f| / m" /> 以下である。<InlineMath math="\mu" /> と <InlineMath math="\nu_m" /> の積分の差も同じ量以下である。よって</p>
                <BlockMath math="\limsup_j \left| \int f \, d\mu_{n_j} - \int f \, d\mu \right| \leq \frac{2 \sup |f|}{m}" />
                <p className="mt-2">となる。<InlineMath math="m \to \infty" /> とすれば <InlineMath math="\mu_{n_j} \Rightarrow \mu" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">十分性の定理を使うと、緊密性を確かめるだけで部分列の存在がわかります。正規分布の族で条件を調べてみます。</p>

            <ContentBox type="example" title="Example 1.2-2 (分散が変わる正規分布)">
                <p>平均 <InlineMath math="0" />、分散 <InlineMath math="\sigma_n^2" /> の正規分布 <InlineMath math="\mu_n" /> を考える。<InlineMath math="\sigma_n \leq c" /> ならば、チェビシェフの不等式より <InlineMath math="\mu_n(|x| > M) \leq c^2 / M^2" /> だから緊密である。<InlineMath math="\sigma_n \to \infty" /> ならば、<InlineMath math="\mu_n([-M, M]) \leq 2M / (\sigma_n \sqrt{2\pi}) \to 0" /> となり、緊密でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">必要性と部分列の原理</h2>

            <p className="leading-relaxed">完備可分な空間では、定理の逆も成り立ちます。つまり、緊密性は部分列がとれるための必要条件でもあります。</p>

            <ContentBox type="theorem" title="Theorem 1.2-2 (プロホロフの定理（必要性）)">
                <p><InlineMath math="S" /> が完備可分な距離空間で、<InlineMath math="\Pi" /> が相対コンパクトならば、<InlineMath math="\Pi" /> は緊密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{ x_i \}" /> を稠密な点列とし、<InlineMath math="G_N" /> を <InlineMath math="B(x_1, 1/k), \ldots, B(x_N, 1/k)" /> の和とする。ある <InlineMath math="N" /> で、すべての <InlineMath math="\mu \in \Pi" /> について <InlineMath math="\mu(G_N) > 1 - \varepsilon 2^{-k}" /> となることを示す。</p>
                <p className="mt-2">そうでなければ、各 <InlineMath math="N" /> に <InlineMath math="\mu_N(G_N) \leq 1 - \varepsilon 2^{-k}" /> となる <InlineMath math="\mu_N \in \Pi" /> がある。部分列は <InlineMath math="\mu" /> に弱収束するとしてよい。Theorem 1.1-1 の (4) より、各 <InlineMath math="M" /> で</p>
                <BlockMath math="\mu(G_M) \leq \liminf_j \mu_{N_j}(G_M) \leq 1 - \varepsilon 2^{-k}" />
                <p className="mt-2">となる。<InlineMath math="M \to \infty" /> とすると <InlineMath math="\mu(S) \leq 1 - \varepsilon 2^{-k}" /> となり、矛盾する。</p>
                <p className="mt-2">こうして選んだ <InlineMath math="G_N" /> の閉包を <InlineMath math="C_k" /> とすれば、<InlineMath math="\displaystyle K = \bigcap C_k" /> はコンパクトで、すべての <InlineMath math="\mu \in \Pi" /> で <InlineMath math="\mu(K) > 1 - 2\varepsilon" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">実際の問題では、部分列の存在だけでなく、列全体の収束を示したいことがほとんどです。そのための原理を述べます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (部分列の原理)">
                <p><InlineMath math="\{ \mu_n \}" /> が緊密で、弱収束する部分列の極限がすべて同じ <InlineMath math="\mu" /> ならば、<InlineMath math="\mu_n \Rightarrow \mu" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mu_n \Rightarrow \mu" /> でないとする。このとき有界連続関数 <InlineMath math="f" />、<InlineMath math="\varepsilon > 0" />、部分列があって、積分の差の絶対値が <InlineMath math="\varepsilon" /> 以上になる。Theorem 1.2-1 より、この部分列はさらに弱収束する部分列をもつ。仮定より極限は <InlineMath math="\mu" /> であり、積分の差は <InlineMath math="0" /> に収束するので矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この原理の典型的な使い方は、特性関数との組み合わせです。</p>

            <ContentBox type="example" title="Example 1.2-3 (特性関数による収束の確認)">
                <p>実数上の <InlineMath math="\{ \mu_n \}" /> が緊密で、特性関数 <InlineMath math="\varphi_n(t)" /> がすべての <InlineMath math="t" /> で <InlineMath math="\varphi(t)" /> に収束するとする。部分列の極限 <InlineMath math="\nu" /> の特性関数は <InlineMath math="\varphi" /> である。特性関数は分布を決めるので、極限はすべて同じになる。Proposition 1.2-2 より <InlineMath math="\mu_n" /> は弱収束する。</p>
            </ContentBox>

            <p className="leading-relaxed">有限次元と無限次元での違いにも触れておきます。</p>

            <ContentBox type="remark" title="無限次元で使うために">
                <p>ユークリッド空間では有界性がそのままコンパクト性に近いので、緊密性は裾の確率を評価すれば確かめられます。連続関数の空間のような無限次元の空間では、有界な集合はコンパクトではありません。そこでは、関数の振動も一様に抑える必要があります。ランダムウォークがブラウン運動に収束することの証明では、この緊密性の確認が中心の作業になります。</p>
            </ContentBox>

            <p className="leading-relaxed">プロホロフの定理は、具体的な極限を知らなくても部分列の収束を保証する点に価値があります。極限が何であるかは、そのあとで特性関数などを使って調べます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>緊密な族は、コンパクト集合に一様に大きな質量をもつ。</li>
                    <li>緊密ならば相対コンパクトであり、完備可分な空間では逆も成り立つ。</li>
                    <li>コンパクトな場合は、点を記号列に符号化して示せる。</li>
                    <li>緊密で部分列の極限が1つならば、列全体が弱収束する。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">プロホロフの定理によって、極限の存在と極限の同定を分けて考えられるようになりました。次の節では、弱収束を距離の言葉で表します。</p>
        </section>
    );
}
