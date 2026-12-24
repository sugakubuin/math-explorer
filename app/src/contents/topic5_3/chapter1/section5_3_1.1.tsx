import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BrouwerFixedPointTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">区間 <InlineMath math="[0, 1]" /> から自分自身への連続関数 <InlineMath math="f" /> は、必ず <InlineMath math="f(x) = x" /> となる点をもちます。<InlineMath math="g(x) = f(x) - x" /> に中間値の定理を使えば分かります。この事実が、<InlineMath math="n" /> 次元の球体でも成り立つというのが、ブラウワーの不動点定理です。この定理は、方程式の解の存在を、解を具体的に求めることなく保証する道具として、非線形解析の出発点になります。</p>

            <p className="leading-relaxed">この節では、証明に位相幾何学の道具を使わず、スペルナーの補題という組合せ論的な補題だけから、ブラウワーの不動点定理を導きます。方針は、単体を細かく分割して各頂点に標識（ラベル）をつけ、標識がすべて異なる小単体を見つけ、分割を細かくしたときの極限として不動点を取り出すことです。この方針は、第 2 章の写像度による別証明や、1.2 節のシャウダーの不動点定理の準備になります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単体と三角形分割</h2>

            <p className="leading-relaxed">まず、分割の対象である単体と、その分割の仕方を定めます。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (単体と三角形分割)">
                <p><InlineMath math="\mathbb{R}^n" /> の <InlineMath math="n+1" /> 個の点 <InlineMath math="v_0, \dots, v_n" /> が、どの点も他の点の張るアフィン部分空間に属さないとき、アフィン独立であるという。このとき、凸包 <InlineMath math="\Delta = \operatorname{conv}\{v_0, \dots, v_n\}" /> を <b><InlineMath math="n" /> 単体（<InlineMath math="n" />-simplex）</b>といい、<InlineMath math="v_i" /> を頂点という。</p>
                <p><InlineMath math="\Delta" /> の点 <InlineMath math="x" /> は、<InlineMath math="\displaystyle x = \sum_i \lambda_iv_i" />、<InlineMath math="\displaystyle \sum_i\lambda_i = 1" /> と一意に書け、<InlineMath math="(\lambda_0, \dots, \lambda_n)" /> を <b>重心座標</b>という。<InlineMath math="\Delta" /> の頂点の部分集合 <InlineMath math="\{v_i : i \in I\}" /> の凸包を、<InlineMath math="\Delta" /> の<b>面</b>という。次元 <InlineMath math="n-1" /> の面を<b>辺面（facet）</b>という。</p>
                <p><InlineMath math="n" /> 単体 <InlineMath math="\Delta" /> の<b>三角形分割</b>とは、<InlineMath math="\Delta" /> に含まれる有限個の <InlineMath math="n" /> 単体の族 <InlineMath math="\mathcal{T}" /> で、次の 2 つを満たすものをいう。</p>
                <p>(1) <InlineMath math="\mathcal{T}" /> の単体の和集合が <InlineMath math="\Delta" /> である。</p>
                <p>(2) <InlineMath math="\mathcal{T}" /> の任意の 2 つの単体の共通部分は、空集合であるか、両方に共通する面である。</p>
                <p>単体の最大の直径を、三角形分割の<b>目の細かさ</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (中点による 4 分割)">
                <p><InlineMath math="\mathbb{R}^2" /> の 2 単体 <InlineMath math="\Delta" /> の頂点を <InlineMath math="A = (0, 0)" />、<InlineMath math="B = (1, 0)" />、<InlineMath math="C = (0, 1)" /> とし、各辺の中点を <InlineMath math="D = (1/2, 0)" />、<InlineMath math="E = (0, 1/2)" />、<InlineMath math="F = (1/2, 1/2)" /> とする。4 つの小三角形 <InlineMath math="ADE" />、<InlineMath math="DBF" />、<InlineMath math="EFC" />、<InlineMath math="DEF" /> は、<InlineMath math="\Delta" /> の三角形分割になる。</p>
                <p>たとえば <InlineMath math="ADE" /> と <InlineMath math="DEF" /> の共通部分は辺 <InlineMath math="DE" /> で、両方の面である。<InlineMath math="ADE" /> と <InlineMath math="DBF" /> の共通部分は、点 <InlineMath math="D" /> だけで、これも共通の面（頂点）である。目の細かさは、最長の辺 <InlineMath math="BC" /> の半分の <InlineMath math="\sqrt{2}/2" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">三角形分割は、見た目が自然な分割ですが、次の 2 つの性質を使うので、定義から確かめておきます。</p>

            <ContentBox type="lemma" title="Lemma 1.1-1 (三角形分割の性質)">
                <p><InlineMath math="\mathcal{T}" /> を、<InlineMath math="n" /> 単体 <InlineMath math="\Delta" /> の三角形分割とする。</p>
                <p>(1) <InlineMath math="\mathcal{T}" /> の単体 <InlineMath math="\sigma" /> の辺面 <InlineMath math="\tau" /> が、<InlineMath math="\Delta" /> の境界に含まれないならば、<InlineMath math="\tau" /> を辺面にもつ <InlineMath math="\mathcal{T}" /> の単体は、ちょうど 2 個ある。<InlineMath math="\tau" /> が <InlineMath math="\Delta" /> の境界に含まれるならば、ちょうど 1 個である。</p>
                <p>(2) <InlineMath math="\Delta" /> の辺面 <InlineMath math="F" /> について、<InlineMath math="F" /> に含まれる <InlineMath math="\mathcal{T}" /> の辺面全体は、<InlineMath math="F" /> の三角形分割になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\tau" /> の相対的な内部の点 <InlineMath math="p" /> で、<InlineMath math="\mathcal{T}" /> の単体の次元 <InlineMath math="n-2" /> 以下の面のどれにも属さないものを取る（有限個の低次元の面の和は、<InlineMath math="\tau" /> の中で閉じた零集合なので、取れる）。<InlineMath math="H" /> を <InlineMath math="\tau" /> を含む超平面とする。<InlineMath math="p" /> を含む単体 <InlineMath math="\sigma' \ne \sigma" /> について、共通部分 <InlineMath math="\sigma \cap \sigma'" /> は <InlineMath math="\sigma" /> の面で、<InlineMath math="p" /> を含む。<InlineMath math="\sigma" /> の面で <InlineMath math="p" /> を含む最小のものは <InlineMath math="\tau" /> なので、<InlineMath math="\sigma \cap \sigma' \supset \tau" /> となり、<InlineMath math="\sigma \ne \sigma'" /> から <InlineMath math="\sigma \cap \sigma' = \tau" /> である。したがって <InlineMath math="\sigma'" /> は、<InlineMath math="\tau" /> を辺面にもつ。</p>
                <p><InlineMath math="\sigma'" /> が、<InlineMath math="H" /> に関して <InlineMath math="\sigma" /> と同じ側にあるとすると、<InlineMath math="p" /> の近くで <InlineMath math="\sigma \cap \sigma'" /> が <InlineMath math="n" /> 次元の集合になり、これは面ではないので矛盾する。よって <InlineMath math="\sigma'" /> は反対側にあり、そのような単体は高々 1 個である。<InlineMath math="p" /> を中心とする小さな球で、<InlineMath math="p" /> を含まない単体と交わらないものを取る。<InlineMath math="\tau" /> が <InlineMath math="\Delta" /> の境界に含まれないなら、反対側の点も <InlineMath math="\Delta" /> に属し、<InlineMath math="\mathcal{T}" /> の単体で覆われる。それは <InlineMath math="p" /> を含むので、反対側の単体がちょうど 1 個ある。<InlineMath math="\tau" /> が <InlineMath math="\Delta" /> の辺面 <InlineMath math="F" /> に含まれるなら、<InlineMath math="\Delta" /> は <InlineMath math="H" /> の片側にあるので、反対側の単体はない。</p>
                <p>(2) <InlineMath math="F" /> の点 <InlineMath math="p" /> で、<InlineMath math="\mathcal{T}" /> の単体の次元 <InlineMath math="n-2" /> 以下の面に属さないものを取る。<InlineMath math="p \in \sigma" /> とすると、<InlineMath math="\sigma \cap F" /> は <InlineMath math="\sigma" /> の面で、<InlineMath math="p" /> を含み、次元は <InlineMath math="n-1" /> 以上である。<InlineMath math="\sigma \ne \sigma \cap F" /> なので、次元は <InlineMath math="n-1" /> で、<InlineMath math="\sigma \cap F" /> は <InlineMath math="\sigma" /> の辺面である。このような <InlineMath math="p" /> 全体は <InlineMath math="F" /> で稠密で、辺面は有限個で閉集合なので、<InlineMath math="F" /> に含まれる辺面の和は <InlineMath math="F" /> に等しい。共通部分の条件は、三角形分割の定義の (2) から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スペルナーの標識</h2>

            <p className="leading-relaxed">三角形分割の頂点に、標識（ラベル）という整数を割り当てる規則を定めます。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (スペルナー標識)">
                <p><InlineMath math="\Delta = \operatorname{conv}\{v_0, \dots, v_n\}" /> の三角形分割 <InlineMath math="\mathcal{T}" /> の頂点全体から、<InlineMath math="\{0, 1, \dots, n\}" /> への写像 <InlineMath math="\ell" /> が、次を満たすとき、<b>スペルナー標識</b>という。</p>
                <p>頂点 <InlineMath math="x" /> が、<InlineMath math="\Delta" /> の面 <InlineMath math="\operatorname{conv}\{v_i : i \in I\}" /> に含まれるならば、<InlineMath math="\ell(x) \in I" /> である。</p>
                <p>とくに <InlineMath math="\ell(v_i) = i" /> である。<InlineMath math="\mathcal{T}" /> の単体が、<InlineMath math="0, 1, \dots, n" /> のすべての標識の頂点をもつとき、その単体を<b>完全標識単体</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (2 単体の標識)">
                <p>Example 1.1-1 の分割で、<InlineMath math="\ell(A) = 0" />、<InlineMath math="\ell(B) = 1" />、<InlineMath math="\ell(C) = 2" /> とし、辺 <InlineMath math="AB" /> 上の <InlineMath math="D" /> に <InlineMath math="1" />、辺 <InlineMath math="AC" /> 上の <InlineMath math="E" /> に <InlineMath math="2" />、辺 <InlineMath math="BC" /> 上の <InlineMath math="F" /> に <InlineMath math="2" /> を割り当てる。<InlineMath math="D" /> は面 <InlineMath math="AB" /> にあり、標識は <InlineMath math="\{0, 1\}" /> に属するので、規則を満たす。<InlineMath math="E" />、<InlineMath math="F" /> も同様である。</p>
                <p>4 つの小三角形の標識の組は、<InlineMath math="ADE" /> が <InlineMath math="(0, 1, 2)" />、<InlineMath math="DBF" /> が <InlineMath math="(1, 1, 2)" />、<InlineMath math="EFC" /> が <InlineMath math="(2, 2, 2)" />、<InlineMath math="DEF" /> が <InlineMath math="(1, 2, 2)" /> なので、完全標識単体は <InlineMath math="ADE" /> の 1 個で、奇数個である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (1 次元の場合)">
                <p>区間 <InlineMath math="[0, 1]" /> を、点 <InlineMath math="0, 0.3, 0.5, 0.8, 1" /> で 4 つに分け、標識を <InlineMath math="0, 0, 1, 0, 1" /> とする。標識が <InlineMath math="\{0, 1\}" /> の線分は、<InlineMath math="[0.3, 0.5]" />、<InlineMath math="[0.5, 0.8]" />、<InlineMath math="[0.8, 1]" /> の 3 個で、奇数個である。1 次元では、これは中間値の定理の離散版である。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の例の個数が、いつも奇数になることを示すのが、次の補題です。</p>

            <ContentBox type="lemma" title="Lemma 1.1-2 (スペルナーの補題)">
                <p><InlineMath math="n" /> 単体 <InlineMath math="\Delta" /> の三角形分割 <InlineMath math="\mathcal{T}" /> の頂点に、スペルナー標識 <InlineMath math="\ell" /> が与えられているとき、完全標識単体は、奇数個存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 0" /> では、<InlineMath math="\Delta" /> は 1 点で、完全標識単体が 1 個ある。<InlineMath math="n - 1" /> のときに成り立つとして、<InlineMath math="n" /> の場合を示す。</p>
                <p><InlineMath math="\mathcal{T}" /> の単体 <InlineMath math="\sigma" /> と、その辺面 <InlineMath math="\tau" /> の組 <InlineMath math="(\sigma, \tau)" /> で、<InlineMath math="\tau" /> の頂点の標識の集合がちょうど <InlineMath math="\{0, \dots, n-1\}" /> であるものを、<b>戸口</b>と呼び、その個数 <InlineMath math="N" /> を 2 通りに数える。</p>
                <p><InlineMath math="\sigma" /> ごとに数える。<InlineMath math="\sigma" /> の頂点の標識が <InlineMath math="0, \dots, n" /> をちょうど 1 回ずつとる（完全標識）なら、戸口は 1 個である。標識の集合が <InlineMath math="\{0, \dots, n-1\}" /> で、ある 1 つの標識がちょうど 2 回現れるなら、頂点 <InlineMath math="n+1" /> 個のうち、重複する 2 頂点のどちらか一方を除いた辺面が戸口となるので、戸口は 2 個である。それ以外の <InlineMath math="\sigma" /> は、戸口をもたない。したがって、完全標識単体の個数を <InlineMath math="a" /> とすると、<InlineMath math="N \equiv a \pmod 2" /> である。</p>
                <p>戸口の辺面 <InlineMath math="\tau" /> ごとに数える。Lemma 1.1-1 (1) により、<InlineMath math="\Delta" /> の境界に含まれない <InlineMath math="\tau" /> は、ちょうど 2 個の単体の面になるので、<InlineMath math="(\sigma, \tau)" /> を 2 個与える。境界に含まれる <InlineMath math="\tau" /> は、1 個与える。境界に含まれる戸口の辺面は、標識の集合が <InlineMath math="\{0, \dots, n-1\}" /> なので、<InlineMath math="v_n" /> を含まない <InlineMath math="\Delta" /> の辺面 <InlineMath math="F_n = \operatorname{conv}\{v_0, \dots, v_{n-1}\}" /> に含まれる（他の辺面 <InlineMath math="F_j" /> (<InlineMath math="j<n" />) に含まれると、標識 <InlineMath math="j" /> が現れない）。よって <InlineMath math="N \equiv b \pmod 2" /> で、<InlineMath math="b" /> は <InlineMath math="F_n" /> に含まれる戸口の辺面の個数である。</p>
                <p>Lemma 1.1-1 (2) により、<InlineMath math="F_n" /> に含まれる辺面は <InlineMath math="F_n" /> の三角形分割で、標識の制限はスペルナー標識である。<InlineMath math="F_n" /> の完全標識単体が、まさに <InlineMath math="b" /> 個の辺面に当たる。帰納法の仮定により <InlineMath math="b" /> は奇数である。以上から、<InlineMath math="a \equiv N \equiv b \equiv 1 \pmod 2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">スペルナーの補題は、標識の割り当てを工夫して、不動点を取り出すのに使います。そのためには、目の細かさがいくらでも小さい三角形分割が必要です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">目の細かい三角形分割</h2>

            <ContentBox type="lemma" title="Lemma 1.1-3 (重心細分)">
                <p><InlineMath math="n" /> 単体 <InlineMath math="\Delta" /> の三角形分割 <InlineMath math="\mathcal{T}" /> に対し、各単体 <InlineMath math="\sigma" /> の面の鎖 <InlineMath math="\sigma_0 \subset \sigma_1 \subset \dots \subset \sigma_n" /> ごとに、各 <InlineMath math="\sigma_k" /> の重心 <InlineMath math="b(\sigma_k)" /> を頂点とする単体を考える。これら全体 <InlineMath math="\mathcal{T}'" /> は、<InlineMath math="\Delta" /> の三角形分割で、目の細かさは <InlineMath math="\mathcal{T}" /> のそれの <InlineMath math="n/(n+1)" /> 倍以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>帰納法で、<InlineMath math="\mathcal{T}'" /> が三角形分割になることを示す。<InlineMath math="n" /> 単体 <InlineMath math="\sigma" /> の重心細分は、重心 <InlineMath math="b(\sigma)" /> を頂点とする錐の集まりで、<InlineMath math="\sigma" /> の各辺面 <InlineMath math="F" /> の重心細分（帰納法の仮定により、<InlineMath math="F" /> の三角形分割）と、<InlineMath math="b(\sigma)" /> との凸包 <InlineMath math="\operatorname{conv}(\{b(\sigma)\} \cup \rho)" /> (<InlineMath math="\rho" /> は <InlineMath math="F" /> の重心細分の単体) からなる。<InlineMath math="\sigma" /> の点 <InlineMath math="x \ne b(\sigma)" /> は、<InlineMath math="b(\sigma)" /> から出る半直線が <InlineMath math="\partial\sigma" /> と交わる点 <InlineMath math="y" /> を通り、<InlineMath math="y" /> は、ある辺面 <InlineMath math="F" /> の重心細分の単体 <InlineMath math="\rho" /> に属するので、<InlineMath math="x" /> は対応する錐に属する。これで被覆性がいえる。2 つの錐の共通部分の条件は、帰納法の仮定と、錐が <InlineMath math="b(\sigma)" /> から出る半直線で分けられることから従う。<InlineMath math="\mathcal{T}" /> の各単体を細分したものが <InlineMath math="\mathcal{T}'" /> で、隣り合う単体の共通の面の上では、細分が一致するので、(2) が成り立つ。</p>
                <p>直径を評価する。<InlineMath math="\mathcal{T}'" /> の単体の 2 頂点 <InlineMath math="b(\sigma_j)" />、<InlineMath math="b(\sigma_k)" /> (<InlineMath math="j < k" />) について、<InlineMath math="b(\sigma_k)" /> は <InlineMath math="\sigma_k" /> の重心、<InlineMath math="b(\sigma_j)" /> は <InlineMath math="\sigma_k" /> の点である。重心 <InlineMath math="\displaystyle b = \frac{1}{m+1}\sum_{i=0}^m w_i" />（<InlineMath math="w_i" /> は <InlineMath math="\sigma_k" /> の頂点、<InlineMath math="m = \dim\sigma_k \le n" />）から、点 <InlineMath math="p \in \sigma_k" /> までの距離は、<InlineMath math="\displaystyle |b - p| \le \max_i |b - w_i|" /> で、<InlineMath math="\displaystyle |b - w_i| \le \frac{1}{m+1}\sum_{l \ne i}|w_l - w_i| \le \frac{m}{m+1}\operatorname{diam}\sigma_k \le \frac{n}{n+1}\operatorname{diam}\sigma_k" /> である。よって <InlineMath math="|b(\sigma_k) - b(\sigma_j)| \le \frac{n}{n+1}\operatorname{diam}\sigma_k" /> となり、<InlineMath math="\mathcal{T}" /> の目の細かさ <InlineMath math="d" /> に対し、<InlineMath math="\mathcal{T}'" /> の単体の直径は、頂点間の距離の最大値として、<InlineMath math="\frac{n}{n+1}d" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">重心細分を <InlineMath math="m" /> 回繰り返すと、目の細かさは <InlineMath math="(n/(n+1))^m \operatorname{diam}\Delta" /> 以下になり、いくらでも小さくできます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ブラウワーの不動点定理</h2>

            <p className="leading-relaxed">準備が整ったので、不動点定理を、まず単体について証明し、次に一般のコンパクト凸集合に広げます。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (ブラウワーの不動点定理)">
                <p><InlineMath math="K \subset \mathbb{R}^n" /> を、空でないコンパクト凸集合とする。連続写像 <InlineMath math="f: K \to K" /> は、不動点をもつ。すなわち、次を満たす <InlineMath math="x^* \in K" /> が存在する。</p>
                <BlockMath math="f(x^*) = x^*" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(i) <InlineMath math="K" /> が <InlineMath math="n" /> 単体 <InlineMath math="\Delta = \operatorname{conv}\{v_0, \dots, v_n\}" /> の場合。重心座標を <InlineMath math="\lambda_i(x)" /> とし、<InlineMath math="\lambda_i" /> は <InlineMath math="\Delta" /> 上の連続関数で、<InlineMath math="\displaystyle \sum_i\lambda_i = 1" /> である。重心細分を繰り返して、目の細かさが <InlineMath math="1/m" /> 以下の三角形分割 <InlineMath math="\mathcal{T}_m" /> を作る（Lemma 1.1-3）。</p>
                <p><InlineMath math="\mathcal{T}_m" /> の頂点 <InlineMath math="x" /> に、標識 <InlineMath math="\ell(x)" /> を次のように割り当てる。<InlineMath math="\lambda_i(x) > 0" /> かつ <InlineMath math="\lambda_i(f(x)) \le \lambda_i(x)" /> を満たす <InlineMath math="i" /> のうち、最小のものを <InlineMath math="\ell(x)" /> とする。このような <InlineMath math="i" /> が存在することは、次のように分かる。<InlineMath math="\lambda_i(x) > 0" /> を満たすすべての <InlineMath math="i" /> について <InlineMath math="\lambda_i(f(x)) > \lambda_i(x)" /> だとすると、<InlineMath math="\lambda_i(x) = 0" /> の <InlineMath math="i" /> では <InlineMath math="\lambda_i(f(x)) \ge 0 = \lambda_i(x)" /> なので、全体で <InlineMath math="\displaystyle 1 = \sum_i\lambda_i(f(x)) > \sum_i\lambda_i(x) = 1" /> となり、矛盾する。</p>
                <p><InlineMath math="x" /> が <InlineMath math="\Delta" /> の面 <InlineMath math="\operatorname{conv}\{v_i : i \in I\}" /> に含まれるなら、<InlineMath math="i \notin I" /> で <InlineMath math="\lambda_i(x) = 0" /> なので、<InlineMath math="\ell(x) \in I" /> である。したがって、<InlineMath math="\ell" /> はスペルナー標識である。</p>
                <p>Lemma 1.1-2 により、完全標識単体 <InlineMath math="\sigma_m" /> が存在する。その頂点を <InlineMath math="x_0^m, \dots, x_n^m" /> とし、<InlineMath math="\ell(x_i^m) = i" /> とすると、<InlineMath math="\lambda_i(f(x_i^m)) \le \lambda_i(x_i^m)" /> である。<InlineMath math="\Delta" /> はコンパクトなので、部分列で <InlineMath math="x_0^m \to x^*" /> と収束する。<InlineMath math="|x_i^m - x_0^m| \le 1/m" /> から、すべての <InlineMath math="i" /> で <InlineMath math="x_i^m \to x^*" /> である。<InlineMath math="f" /> と <InlineMath math="\lambda_i" /> は連続なので、極限で <InlineMath math="\lambda_i(f(x^*)) \le \lambda_i(x^*)" /> がすべての <InlineMath math="i" /> で成り立つ。両辺の和は <InlineMath math="1" /> で等しいので、すべての <InlineMath math="i" /> で等号が成り立ち、<InlineMath math="f(x^*) = x^*" /> を得る。</p>
                <p>(ii) 一般の <InlineMath math="K" /> の場合。<InlineMath math="K" /> を含む <InlineMath math="n" /> 単体 <InlineMath math="\Delta" /> を取る。<InlineMath math="K" /> は閉凸集合なので、各点 <InlineMath math="x \in \mathbb{R}^n" /> に最も近い <InlineMath math="K" /> の点 <InlineMath math="r(x)" /> が一意に存在し（4-1 関数解析 の Theorem 7.1-1）、<InlineMath math="r" /> は連続（1-リプシッツ連続）で、<InlineMath math="K" /> 上では恒等写像である。<InlineMath math="g = f \circ r: \Delta \to K \subset \Delta" /> は連続なので、(i) により不動点 <InlineMath math="x^* = f(r(x^*))" /> をもつ。<InlineMath math="x^* \in K" /> なので <InlineMath math="r(x^*) = x^*" /> となり、<InlineMath math="f(x^*) = x^*" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の仮定のうち、コンパクト性と凸性は、どちらも必要です。具体例で、定理を確かめます。</p>

            <ContentBox type="example" title="Example 1.1-4 (連立方程式の解の存在)">
                <p>正方形 <InlineMath math="K = [0, 1]^2" /> 上で、<InlineMath math="f(x, y) = (\cos y, \cos x)" /> を考える。<InlineMath math="\cos" /> は <InlineMath math="[0, 1]" /> を <InlineMath math="[\cos 1, 1] \subset [0, 1]" /> に写すので、<InlineMath math="f: K \to K" /> は連続である。Theorem 1.1-1 により、<InlineMath math="\cos y = x" />、<InlineMath math="\cos x = y" /> を満たす <InlineMath math="(x, y) \in K" /> が存在する。</p>
                <p>実際、<InlineMath math="x = y" /> とおいた <InlineMath math="\cos x = x" /> の解 <InlineMath math="x \approx 0.7391" /> が、不動点である。この例では不動点が計算できるが、定理は、解の計算を経由せずに存在だけを保証する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-5 (ペロン＝フロベニウスの定理の存在部分)">
                <p>すべての成分が正の <InlineMath math="n" /> 次実正方行列 <InlineMath math="A" /> を考える。単体 <InlineMath math="\displaystyle \Delta = \{x \in \mathbb{R}^n : x_i \ge 0,\ \sum_ix_i = 1\}" /> 上で、<InlineMath math="f(x) = Ax/\|Ax\|_1" /> とおくと、<InlineMath math="Ax" /> の成分は正で和が正なので、<InlineMath math="f: \Delta \to \Delta" /> は連続である。Theorem 1.1-1 により、<InlineMath math="f(x^*) = x^*" /> となる <InlineMath math="x^*" /> が存在し、<InlineMath math="Ax^* = \|Ax^*\|_1x^*" /> から、<InlineMath math="x^*" /> は固有値 <InlineMath math="\|Ax^*\|_1 > 0" /> の、成分が非負の固有ベクトルである。</p>
                <p><InlineMath math="A = \begin{pmatrix}2&1\\1&2\end{pmatrix}" /> では、<InlineMath math="x^* = (1/2, 1/2)" /> で、<InlineMath math="Ax^* = (3/2, 3/2) = 3x^*" /> なので、固有値は <InlineMath math="3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ブラウワーの不動点定理から、球体の境界への連続な退縮（レトラクション）が存在しないこと、および、境界上でベクトル場が外向きなら内部に零点があること、がすぐに分かります。後者は、5.1 節で、単調作用素の方程式を有限次元で解く際に使います。</p>

            <ContentBox type="corollary" title="Corollary 1.1-1 (退縮の非存在)">
                <p><InlineMath math="B" /> を <InlineMath math="\mathbb{R}^n" /> の閉単位球、<InlineMath math="S = \partial B" /> とする。連続写像 <InlineMath math="r: B \to S" /> で、<InlineMath math="S" /> 上で恒等写像となるもの（退縮）は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>退縮 <InlineMath math="r" /> があるとすると、<InlineMath math="-r: B \to S \subset B" /> は連続なので、Theorem 1.1-1 により、<InlineMath math="x = -r(x)" /> となる <InlineMath math="x \in B" /> が存在する。<InlineMath math="x = -r(x) \in S" /> なので <InlineMath math="r(x) = x" /> で、<InlineMath math="x = -x" />、すなわち <InlineMath math="x = 0" /> となるが、<InlineMath math="0 \notin S" /> で矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の系は、境界上での向きの条件だけから、内部の零点の存在を導きます。</p>

            <ContentBox type="corollary" title="Corollary 1.1-2 (外向きのベクトル場の零点)">
                <p><InlineMath math="B_R" /> を <InlineMath math="\mathbb{R}^n" /> の原点中心、半径 <InlineMath math="R" /> の閉球とし、<InlineMath math="F: B_R \to \mathbb{R}^n" /> を連続写像とする。<InlineMath math="\|x\| = R" /> のすべての <InlineMath math="x" /> で <InlineMath math="\langle F(x), x\rangle \ge 0" /> ならば、<InlineMath math="B_R" /> に <InlineMath math="F(x) = 0" /> となる点が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> が <InlineMath math="B_R" /> に零点をもたないとする。<InlineMath math="g(x) = -RF(x)/\|F(x)\|" /> は連続写像 <InlineMath math="B_R \to \partial B_R \subset B_R" /> で、Theorem 1.1-1 により不動点 <InlineMath math="x = g(x)" /> をもつ。このとき <InlineMath math="\|x\| = R" /> で、<InlineMath math="\langle F(x), x\rangle = -R\|F(x)\| < 0" /> となり、仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここまでの結果が、非線形解析の中でどのような位置にあるかを、歴史と合わせて整理しておきます。</p>

            <ContentBox type="remark" title="不動点定理の位置づけ">
                <p>ブラウワーの不動点定理は、ブラウワー（Brouwer）が 1910 年代に証明しました。位相幾何学では、球面の恒等写像が可縮でないこと（ホモロジー群）から導かれますが、ここでは、スペルナー（Sperner）が 1928 年に示した組合せ論的な補題を使いました。この方法は、不動点を計算するアルゴリズム（スカーフの方法など）の原理にもなっています。</p>
                <p>定理は、不動点の存在だけを保証し、一意性や個数は述べません。また、無限次元では成り立ちません（1.2 節で、ヒルベルト空間の例を見ます）。無限次元の場合には、写像のコンパクト性が必要で、それを扱うのがシャウダーの不動点定理です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、スペルナーの補題から、有限次元の不動点定理を導きました。次の節では、この定理を無限次元のバナッハ空間に広げます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単体の三角形分割は、頂点の標識（スペルナー標識）の割り当てと組み合わせて使う（Definition 1.1-1、1.1-2）。</li>
                    <li>スペルナーの補題により、完全標識単体は奇数個存在する（Lemma 1.1-2）。</li>
                    <li>重心細分で、目の細かさをいくらでも小さくできる（Lemma 1.1-3）。</li>
                    <li>コンパクト凸集合から自身への連続写像は、不動点をもつ（Theorem 1.1-1）。</li>
                    <li>球体から境界への退縮は存在せず（Corollary 1.1-1）、外向きの連続なベクトル場は零点をもつ（Corollary 1.1-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
