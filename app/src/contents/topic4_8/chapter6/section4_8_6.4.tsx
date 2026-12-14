import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_4_1 } from '../figures/Figures';

export default function HomoclinicOrbitsAndBifurcation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">鞍点の安定多様体と不安定多様体が交わる点では、軌道が過去も未来も同じ鞍点に収束します。このような軌道（ホモクリニック軌道）は、周期軌道の分岐とカオスの両方に、中心的な役割を果たします。本節では、ホモクリニック軌道を定義し、平面上でそれが周期軌道を生む分岐（ホモクリニック分岐）を調べ、横断的なホモクリニック点からカオスが生じることを述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホモクリニック軌道</h2>

            <ContentBox type="definition" title="Definition 6.4-1 (ホモクリニック軌道・ヘテロクリニック軌道)">
                <p>鞍点 <InlineMath math="p" /> に対し、<InlineMath math="W^s(p)\cap W^u(p)" /> に属する、<InlineMath math="p" /> 自身ではない点を通る軌道を、<InlineMath math="p" /> の<b>ホモクリニック軌道（homoclinic orbit）</b>という。すなわち、<InlineMath math="t\to\pm\infty" /> の両方で <InlineMath math="p" /> に収束する軌道である。異なる2つの鞍点 <InlineMath math="p\ne q" /> について、<InlineMath math="W^u(p)\cap W^s(q)" /> の点を通る軌道を<b>ヘテロクリニック軌道（heteroclinic orbit）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (ホモクリニック軌道をもつ系)">
                <p><InlineMath math="\dot x = y,\ \dot y = x-x^2" /> はエネルギー <InlineMath math="H = y^2/2-x^2/2+x^3/3" /> を保存する。原点は鞍点（<InlineMath math="Df(0) = \begin{pmatrix}0&1\\1&0\end{pmatrix}" /> の固有値 <InlineMath math="\pm1" />）で <InlineMath math="H(0) = 0" /> である。<InlineMath math="H = 0" /> は、次を満たす。</p>
                <BlockMath math="y^2 = x^2\Bigl(1-\frac{2x}{3}\Bigr)" />
                <p>これは <InlineMath math="0\le x\le3/2" /> の範囲で、原点を通る閉曲線 <InlineMath math="y = \pm x\sqrt{1-2x/3}" /> をなす。この曲線上の軌道は、<InlineMath math="t\to\pm\infty" /> で原点に収束するので、ホモクリニック軌道である。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>ホモクリニック軌道。</>}>
                <Fig6_4_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平面上のホモクリニック分岐</h2>
            <p className="leading-relaxed">ホモクリニック軌道は、構造安定でない現象で、パラメータを動かすと壊れます。そのとき近くに周期軌道が生まれることがあります。鞍点の近くを通過する軌道が決める写像から、その様子を調べます。</p>
            <p className="leading-relaxed">鞍点の固有値を <InlineMath math="-a<0<b" />、<InlineMath math="\nu = a/b" /> とします。鞍点の近傍で、線形近似 <InlineMath math="\dot x = -ax,\ \dot y = by" /> を考えます。入口の断面 <InlineMath math="\{x = \delta\}" /> の点 <InlineMath math="y = \xi" /> から出た軌道は、時間 <InlineMath math="t = \frac1b\log(\delta/\xi)" /> で出口の断面 <InlineMath math="\{y = \delta\}" /> に達し、そこでの <InlineMath math="x" /> 座標は <InlineMath math="\delta e^{-at} = \delta^{1-\nu}\xi^\nu" /> になります。したがって、鞍点の近くの通過は <InlineMath math="\xi\mapsto\delta^{1-\nu}\xi^\nu" /> で与えられ、これに大域的な戻りの滑らかな写像を合成して、ポアンカレ写像を、次の形で近似します。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (モデル写像の不動点)">
                <p><InlineMath math="c>0" /> とし、写像 <InlineMath math="P(\xi) = \mu+c\xi^\nu" />（<InlineMath math="\xi>0" />）の、<InlineMath math="\xi = 0" /> の近くの不動点を調べる。</p>
                <p>(1) <InlineMath math="\nu>1" /> のとき、<InlineMath math="\mu>0" /> が小さければ、不動点がただ1つ存在して吸引的で、<InlineMath math="\mu\le0" /> では存在しない。</p>
                <p>(2) <InlineMath math="\nu<1" /> のとき、<InlineMath math="\mu<0" /> が小さければ、不動点がただ1つ存在して反発的で、<InlineMath math="\mu\ge0" /> では存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>不動点は <InlineMath math="h(\xi) = \mu+c\xi^\nu-\xi = 0" /> の根である。</p>
                <p>(1) <InlineMath math="\nu>1" /> のとき、<InlineMath math="h'(\xi) = c\nu\xi^{\nu-1}-1<0" />（<InlineMath math="\xi" /> が小さいとき）で、<InlineMath math="h" /> は狭義単調減少である。<InlineMath math="h(0) = \mu" />。<InlineMath math="\mu\le0" /> なら <InlineMath math="h<0" /> なので根がない。<InlineMath math="\mu>0" /> なら、<InlineMath math="h(2\mu) = -\mu+c2^\nu\mu^\nu<0" />（<InlineMath math="\mu" /> が小さいとき）で、中間値の定理から、<InlineMath math="(0,2\mu)" /> に根がただ1つある。そこで <InlineMath math="P' = c\nu\xi^{\nu-1}<1" /> で、吸引的である。</p>
                <p>(2) <InlineMath math="\nu<1" /> のとき、<InlineMath math="h'(\xi) = c\nu\xi^{\nu-1}-1>0" />（<InlineMath math="\xi" /> が小さいとき）で、<InlineMath math="h" /> は狭義単調増加である。<InlineMath math="\mu\ge0" /> なら <InlineMath math="h>0" /> で根がない。<InlineMath math="\mu<0" /> なら、<InlineMath math="h(0) = \mu<0" /> で、<InlineMath math="\xi_1 = (2|\mu|/c)^{1/\nu}\ll|\mu|" /> に対し <InlineMath math="h(\xi_1) = \mu+2|\mu|-\xi_1>0" /> なので、根がただ1つある。そこで <InlineMath math="P' = c\nu\xi^{\nu-1}>1" /> で、反発的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この写像が、実際の系のポアンカレ写像の主要部であることから、次の定理が従います。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (平面上のホモクリニック分岐)">
                <p>平面上の系 <InlineMath math="\dot x = f(x,\mu)" /> が、<InlineMath math="\mu = 0" /> で、鞍点 <InlineMath math="p" />（固有値 <InlineMath math="-a<0<b" />、<InlineMath math="a\ne b" />）のホモクリニック軌道 <InlineMath math="\Gamma" /> をもち、パラメータ <InlineMath math="\mu" /> が、安定多様体と不安定多様体の間隔に横断的に効くとする（間隔が <InlineMath math="\mu" /> に比例する）。<InlineMath math="\nu = a/b" /> とする。</p>
                <p>(1) <InlineMath math="\nu>1" />（鞍点量 <InlineMath math="-a+b<0" />）のとき、<InlineMath math="\mu" /> の片側（間隔の符号が、<InlineMath math="W^u" /> が <InlineMath math="\Gamma" /> の内側に入る側）で、<InlineMath math="\Gamma" /> の近くに安定な周期軌道がただ1つ存在し、その周期は <InlineMath math="\mu\to0" /> で発散する。</p>
                <p>(2) <InlineMath math="\nu<1" /> のとき、同様に不安定な周期軌道がただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>鞍点の近傍の通過は、上の考察から <InlineMath math="\xi\mapsto\delta^{1-\nu}\xi^\nu(1+o(1))" /> で与えられる（<InlineMath math="C^1" /> 級の座標変換で、鞍点で線形化してよい。ハートマン＝グロブマンの定理の滑らかな版による）。出口断面から入口断面への大域的な移動は、<InlineMath math="\Gamma" /> に沿う流れで、滑らかな写像で与えられ、その像の中心は、安定多様体と不安定多様体の間隔 <InlineMath math="\propto\mu" /> である。したがって、ポアンカレ写像は <InlineMath math="P(\xi) = \mu+c\xi^\nu+\cdots" />（<InlineMath math="c>0" />）の形となり、Proposition 6.4-1 により、不動点（周期軌道）の存在、一意性と安定性が決まる。周期は、鞍点の近くでの滞在時間 <InlineMath math="\frac1b\log(\delta/\xi)" /> を含み、<InlineMath math="\xi\to0" /> で発散する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="a = b" /> の場合は、定理は適用できません。</p>

            <ContentBox type="example" title="Example 6.4-2 (保存系の摂動)">
                <p><InlineMath math="\dot x = y,\ \dot y = x-x^2+\mu y" /> では、固有値が <InlineMath math="\pm1" />（<InlineMath math="\nu = 1" />）で、Theorem 6.4-1 の対象外である。エネルギーは <InlineMath math="\dot H = \mu y^2" /> を満たし、<InlineMath math="\mu\ne0" /> では、<InlineMath math="H" /> は閉軌道に沿って単調なので、周期軌道は存在しない。<InlineMath math="\mu = 0" /> でホモクリニック軌道が壊れ、その内側を回る軌道は、<InlineMath math="\mu>0" /> で外へ、<InlineMath math="\mu<0" /> で内へ、らせん状に動く。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">横断的ホモクリニック点とカオス</h2>
            <p className="leading-relaxed">2次元の微分同相写像（流れのポアンカレ写像など）では、安定多様体と不安定多様体が、横断的に交わることがあります。</p>

            <ContentBox type="definition" title="Definition 6.4-2 (横断的ホモクリニック点)">
                <p>微分同相写像 <InlineMath math="F" /> の双曲型不動点 <InlineMath math="p" /> に対し、<InlineMath math="q\in W^s(p)\cap W^u(p)" />（<InlineMath math="q\ne p" />）を<b>ホモクリニック点</b>という。<InlineMath math="q" /> で <InlineMath math="T_qW^s(p)+T_qW^u(p)" /> が接空間全体に等しいとき、<InlineMath math="q" /> は<b>横断的（transversal）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-3 (トーラス上の線形自己同型)">
                <p><InlineMath math="A = \begin{pmatrix}2&1\\1&1\end{pmatrix}" /> が定める <InlineMath math="T^2 = \mathbb{R}^2/\mathbb{Z}^2" /> 上の写像 <InlineMath math="F" /> の不動点 <InlineMath math="0" /> を考える。<InlineMath math="A" /> の固有値は <InlineMath math="(3\pm\sqrt5)/2" /> で、<InlineMath math="W^u(0)" /> は大きい固有値の固有方向の直線を <InlineMath math="T^2" /> に射影したもの、<InlineMath math="W^s(0)" /> は小さい方の固有方向の直線の射影である。固有方向の傾きは無理数なので、格子点 <InlineMath math="n = (1,0)" /> は、どちらの直線にも属さず、<InlineMath math="n = a\,e_u+b\,e_s" /> と一意に書けて <InlineMath math="a,b\ne0" /> である。点 <InlineMath math="a\,e_u\in W^u" /> は <InlineMath math="-b\,e_s\in W^s" /> と <InlineMath math="T^2" /> で同じ点になるので、これはホモクリニック点で、2直線は異なる方向なので横断的である。</p>
            </ContentBox>
            <p className="leading-relaxed">横断的ホモクリニック点があると、そのまわりに、馬蹄とよばれる複雑な不変集合ができます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (スメール＝バーコフのホモクリニック定理)">
                <p><InlineMath math="F" /> を <InlineMath math="C^1" /> 級の微分同相写像とし、<InlineMath math="q" /> を双曲型不動点 <InlineMath math="p" /> の横断的ホモクリニック点とする。このとき、ある <InlineMath math="N" /> について、<InlineMath math="F^N" /> は、<InlineMath math="p" /> と <InlineMath math="q" /> の近傍に、2つのシンボルの全シフトに共役な、閉不変集合をもつ。特に、周期点が稠密で、稠密軌道をもつ不変集合が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>横断性により、<InlineMath math="p" /> の近傍の局所不安定多様体の小さな部分 <InlineMath math="V" /> を、<InlineMath math="F^n" /> で <InlineMath math="q" /> の近傍に延ばすと、<InlineMath math="W^s_{\mathrm{loc}}(p)" /> を横切る細長い帯が得られる。この帯を、さらに <InlineMath math="F^m" /> で動かすと、<InlineMath math="p" /> の近くの正方形 <InlineMath math="S" /> を、<InlineMath math="S" /> と2つの細長い帯で交わるように、写せることを、<InlineMath math="\lambda"/>-補題（傾き補題）で示す。この2つの帯が、<InlineMath math="F^N" /> に対する馬蹄の2つの枝となる（§7.3 で詳しく調べる）。2つのシンボルへの対応が、記号力学系への共役を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理が、カオスへの道筋を与えます。</p>

            <ContentBox type="remark" title="メルニコフ法とカオスの検出">
                <p>平面の保存系に、時間周期的な小さな摂動を加えたとき、ホモクリニック軌道が壊れ、安定多様体と不安定多様体の間隔は、メルニコフ関数 <InlineMath math="\displaystyle M(t_0) = \int_{-\infty}^\infty f(q_0(t))\wedge g(q_0(t),t+t_0)\,dt" /> で、<InlineMath math="\varepsilon" /> の1次まで与えられます（<InlineMath math="q_0" /> はホモクリニック軌道、<InlineMath math="g" /> は摂動）。<InlineMath math="M" /> が単純な零点をもてば、2つの多様体が横断的に交わり、Theorem 6.4-2 によりカオス的な不変集合が現れます。強制振り子や強制ダフィング方程式で、カオスの発生条件が解析的に得られるのは、このためです。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ホモクリニック軌道は、鞍点の安定多様体と不安定多様体が重なって、両方向で鞍点に収束する軌道である（Definition 6.4-1）。</li>
                    <li>平面上では、ホモクリニック軌道が壊れるとき、鞍点量の符号に応じて、安定または不安定な周期軌道が生まれる（Proposition 6.4-1、Theorem 6.4-1）。</li>
                    <li>横断的ホモクリニック点があると、馬蹄に似た不変集合が現れ、カオス的な挙動が生じる（Definition 6.4-2、Theorem 6.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
