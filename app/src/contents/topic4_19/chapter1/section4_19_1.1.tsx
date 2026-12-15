import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4191 } from '../figures/Figures';

export default function ProcessesAndDistributions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">株価の動き、待ち行列の長さ、微粒子の運動のように、偶然に左右されながら時間とともに変化する量は数多くあります。ある1つの時刻の値だけであれば、確率変数で表せます。しかし「一度でもある水準を超えるか」「時間平均はどうなるか」という問いは、すべての時刻の値を同時に扱わなければ述べることもできません。</p>

            <p className="leading-relaxed">そのための対象が確率過程です。定義そのものは確率変数を時刻ごとに並べただけの簡単なものですが、時刻が連続のときには、各時刻の分布を指定しても道の形が決まらないという、離散の場合にはない難しさが現れます。この節では基本の用語を準備し、どこに注意が必要かを具体例で確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率過程と道</h2>

            <p className="leading-relaxed">以下では確率空間 <InlineMath math="(\Omega, \mathcal{F}, P)" /> を固定します。時刻を表す添字の集合を1つ決め、その時刻ごとに確率変数を1つずつ対応させます。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (確率過程)">
                <p>集合 <InlineMath math="T" /> を添字にもつ実数値確率変数の族 <InlineMath math="X = (X_t)_{t \in T}" /> を<b>確率過程</b>（stochastic process、random process）という。<InlineMath math="T" /> を添字集合（時間の集合）、値をとる空間を状態空間という。<InlineMath math="\omega \in \Omega" /> を固定して得られる <InlineMath math="T" /> 上の関数 <InlineMath math="t \mapsto X_t(\omega)" /> を、<InlineMath math="\omega" /> に対する<b>道</b>（サンプルパス、見本関数、sample path）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (ランダムウォーク)">
                <p><InlineMath math="\xi_1, \xi_2, \ldots" /> が独立で <InlineMath math="P(\xi_k = \pm 1) = 1/2" /> を満たすとする。<InlineMath math="S_0 = 0" />、<InlineMath math="S_n = \xi_1 + \cdots + \xi_n" /> は、<InlineMath math="T = \{ 0, 1, 2, \ldots \}" /> を添字集合とし、整数を状態空間とする確率過程である。<InlineMath math="\xi_1, \xi_2, \xi_3" /> の値が <InlineMath math="1, 1, -1" /> となる <InlineMath math="\omega" /> の道は <InlineMath math="0, 1, 2, 1" /> と進む。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>ランダムウォークの3本の道。同じ確率過程でも、偶然の結果ごとに異なる関数が現れる。</>}>
                <Fig4191 />
            </Figure>

            <p className="leading-relaxed">確率過程は、添字集合と状態空間の種類で分類するのが基本です。添字が整数であれば離散時間、区間であれば連続時間の過程といいます。状態空間も、有限集合や可算集合の場合と、実数やベクトルの場合に分けられます。このトピックで中心になるのは、連続時間で実数値をとる過程です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限次元分布</h2>

            <p className="leading-relaxed">無限個の確率変数をまとめた分布を、いきなり扱うのは簡単ではありません。そこで、有限個の時刻を取り出したときの分布を考えます。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (有限次元分布)">
                <p>相異なる <InlineMath math="t_1, \ldots, t_n \in T" /> に対して、<InlineMath math="(X_{t_1}, \ldots, X_{t_n})" /> の分布</p>
                <BlockMath math="\mu_{t_1 \ldots t_n}(B) = P\big( (X_{t_1}, \ldots, X_{t_n}) \in B \big)" />
                <p className="mt-2">を考える。ここで <InlineMath math="B" /> は <InlineMath math="\mathbb{R}^n" /> のボレル集合である。これらをすべて集めた族を、<InlineMath math="X" /> の<b>有限次元分布</b>（finite-dimensional distributions）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (独立な硬貨投げ)">
                <p>ランダムウォークで時刻 <InlineMath math="1, 2" /> を取り出すと、<InlineMath math="(S_1, S_2)" /> は4点 <InlineMath math="(1,2), (1,0), (-1,0), (-1,-2)" /> をそれぞれ確率 <InlineMath math="1/4" /> でとる。各時刻の分布だけを見た <InlineMath math="S_1" /> と <InlineMath math="S_2" /> の周辺分布からは、点 <InlineMath math="(1,-2)" /> が起こらないことは分からない。</p>
            </ContentBox>

            <p className="leading-relaxed">この例が示すように、時刻どうしの関係は1次元の分布には含まれません。有限次元分布はその関係をすべて記録していますが、それでも道の性質までは定まりません。次にそれを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">修正と区別できないこと</h2>

            <p className="leading-relaxed">2つの過程が「同じ」であることには、いくつかの強さがあります。違いは、時刻が非可算個あるときに現れます。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (修正と区別不能)">
                <p>同じ確率空間の過程 <InlineMath math="X, Y" /> について、各 <InlineMath math="t \in T" /> で <InlineMath math="P(X_t = Y_t) = 1" /> であるとき、<InlineMath math="Y" /> は <InlineMath math="X" /> の<b>修正</b>（変形、modification、version）であるという。ある確率 <InlineMath math="1" /> の事象の上で、すべての <InlineMath math="t" /> について同時に <InlineMath math="X_t = Y_t" /> であるとき、<InlineMath math="X" /> と <InlineMath math="Y" /> は<b>区別できない</b>（indistinguishable）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (1点だけ値が違う過程)">
                <p><InlineMath math="U" /> を区間 <InlineMath math="[0,1]" /> 上の一様分布に従う確率変数とし、<InlineMath math="t \in [0,1]" /> に対して <InlineMath math="X_t = 0" /> とする。<InlineMath math="Y_t" /> は <InlineMath math="t = U" /> のとき <InlineMath math="1" />、それ以外で <InlineMath math="0" /> とする。各 <InlineMath math="t" /> で <InlineMath math="P(Y_t \neq X_t) = P(U = t) = 0" /> だから修正である。しかしどの <InlineMath math="\omega" /> でも <InlineMath math="t = U(\omega)" /> で値が異なるので、区別できる。</p>
            </ContentBox>

            <p className="leading-relaxed">上の2つの過程は有限次元分布が一致しますが、一方の道は連続で、他方の道は不連続です。道に正則性があれば、このようなことは起こりません。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (連続な修正の一意性)">
                <p><InlineMath math="T" /> を区間とし、<InlineMath math="X" /> と <InlineMath math="Y" /> の道がすべて右連続であるとする。<InlineMath math="Y" /> が <InlineMath math="X" /> の修正ならば、<InlineMath math="X" /> と <InlineMath math="Y" /> は区別できない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D" /> を、<InlineMath math="T" /> の有理数の点と、<InlineMath math="T" /> が右端をもつならばその右端とからなる可算集合とする。事象 <InlineMath math="N_t = \{ X_t \neq Y_t \}" /> の <InlineMath math="t \in D" /> にわたる和集合 <InlineMath math="N" /> は確率 <InlineMath math="0" /> である。<InlineMath math="\omega \notin N" /> とする。<InlineMath math="t" /> が右端でなければ、<InlineMath math="t" /> に右から近づく <InlineMath math="s \in D" /> がとれる。<InlineMath math="X_s(\omega) = Y_s(\omega)" /> と右連続性より <InlineMath math="X_t(\omega) = Y_t(\omega)" /> となる。右端は <InlineMath math="D" /> に含まれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">したがって、連続時間の過程では、有限次元分布が指定されたあとに、道のよい修正を選ぶという2段階の作業が必要になります。次の節と§1.3がそれぞれの段階です。</p>

            <ContentBox type="remark" title="可算個の時刻で足りる事象">
                <p>非可算個の時刻にわたる上限は、一般には確率変数になるとは限りません。道が右連続であれば、有理数の時刻（と区間の右端）だけで上限が計算できるので、確率変数になります。このトピックで正則な道を重視する理由の1つです。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の用語は、このトピック全体で繰り返し使います。特に、何かを「ほとんどすべての道について」述べるときには、例外の事象が時刻によらないことを確かめる習慣をつけてください。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>確率過程は添字をもつ確率変数の族で、<InlineMath math="\omega" /> を固定すると道が得られる。</li>
                    <li>有限次元分布は時刻どうしの関係を記録するが、道の形までは定めない。</li>
                    <li>修正は各時刻ごと、区別不能はすべての時刻で同時の一致である。右連続な道では両者は同じになる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
