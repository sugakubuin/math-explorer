import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_3_5() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">誘導指標は、指標を作る強力な方法でした。では、すべての指標は、小さな部分群の指標を誘導したものから作れるのでしょうか。この問いに答えるのがアルティンとブラウアーの定理です。アルティンの定理は有理数係数でよいなら巡回部分群で足りること、ブラウアーの定理は整数係数なら少し大きい初等部分群で足りることを述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指標環とアルティンの定理</h2>

            <p className="leading-relaxed">指標の和は指標ですが、差は一般には指標になりません。差も含めて考えると、扱いやすい代数的な対象になります。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (指標環)">
                <p>既約指標の整数係数の一次結合を<b>仮想指標</b>（virtual character）という。その全体を <InlineMath math="R(G)" /> と書き、<InlineMath math="G" /> の<b>指標環</b>という。テンソル積により <InlineMath math="R(G)" /> は環になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (仮想指標)">
                <p><InlineMath math="S_3" /> で <InlineMath math="1 - \mathrm{sgn}" /> は、単位元と3次巡回置換で <InlineMath math="0" />、互換で <InlineMath math="2" /> の値をとる仮想指標である。単位元での値が <InlineMath math="0" /> なので、指標ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">仮想指標 <InlineMath math="\theta" /> が既約指標であるためには、<InlineMath math="\langle \theta, \theta \rangle = 1" /> かつ <InlineMath math="\theta(e) > 0" /> であれば十分です。係数の2乗和が <InlineMath math="1" /> になるからです。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (アルティンの定理)">
                <p><InlineMath math="G" /> の任意の指標は、巡回部分群の 1 次の指標を誘導した指標の、有理数係数の一次結合で表される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>類関数の空間の中で、誘導指標 <InlineMath math="\mathrm{Ind}\, \lambda" />（<InlineMath math="C" /> は巡回、<InlineMath math="\lambda" /> は 1 次）が張る部分空間を考える。これらすべてに直交する類関数 <InlineMath math="\alpha" /> は、相互律により <InlineMath math="\langle \lambda, \mathrm{Res}_C \alpha \rangle = 0" /> を満たす。<InlineMath math="C" /> の 1 次指標は <InlineMath math="C" /> の類関数を張るから <InlineMath math="\alpha|_C = 0" /> である。<InlineMath math="g" /> は <InlineMath math="\langle g \rangle" /> に含まれるので <InlineMath math="\alpha = 0" /> である。よって誘導指標は類関数全体を張る。</p>
                <p className="mt-2">既約指標を基底にすると、誘導指標は整数の座標をもつ。整数ベクトルが複素数上で全体を張れば、有理数上でも張るので主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は係数の存在を述べるだけですが、小さな群では、係数を具体的に求められます。</p>

            <ContentBox type="example" title="Example 3.5-2 (3次対称群の自明指標)">
                <p><InlineMath math="S_3" /> の巡回部分群 <InlineMath math="\{e\}" />、<InlineMath math="C_2" />、<InlineMath math="C_3" /> の自明指標の誘導は、順に <InlineMath math="1 + \mathrm{sgn} + 2 \chi_W" />、<InlineMath math="1 + \chi_W" />、<InlineMath math="1 + \mathrm{sgn}" /> である。したがって</p>
                <BlockMath math="1 = \mathrm{Ind}_{C_2} 1 + \tfrac{1}{2} \mathrm{Ind}_{C_3} 1 - \tfrac{1}{2} \mathrm{Ind}_{\{e\}} 1" />
                <p className="mt-2">であり、有理数の係数が必要である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ソロモンの定理</h2>

            <p className="leading-relaxed">整数係数で表すには、巡回群では足りません。そこで、次の群を考えます。</p>

            <ContentBox type="definition" title="Definition 3.5-2 (準初等群と初等群)">
                <p>素数 <InlineMath math="p" /> に対し、群 <InlineMath math="H" /> が、位数が <InlineMath math="p" /> と素な巡回正規部分群 <InlineMath math="C" /> をもち <InlineMath math="H/C" /> が <InlineMath math="p" /> 群であるとき、<InlineMath math="H" /> を <b>p-準初等群</b>（p-quasi-elementary group）という。さらに <InlineMath math="H = C \times P" />（<InlineMath math="P" /> は <InlineMath math="p" /> 群）と直積になるとき <b>p-初等群</b>（p-elementary group）という。ある素数についてそうなる群を、準初等群、初等群という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-3 (準初等だが初等でない群)">
                <p><InlineMath math="S_3" /> は巡回正規部分群 <InlineMath math="C_3" /> をもち <InlineMath math="S_3 / C_3" /> は位数 <InlineMath math="2" /> だから、2-準初等である。しかし直積 <InlineMath math="C_3 \times C_2" /> ではないので、初等群ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">準初等群の部分群、初等群の部分群は、また同じ種類の群です。ソロモンの定理を示すために、整数値の関数の環についての補題を用意します。</p>

            <ContentBox type="lemma" title="Lemma 3.5-1 (関数の環の補題)">
                <p><InlineMath math="S" /> を有限集合、<InlineMath math="R" /> を <InlineMath math="S" /> 上の整数値関数の集合で、和、差、積で閉じたものとする。定数関数 <InlineMath math="1" /> が <InlineMath math="R" /> に属さないならば、ある <InlineMath math="x \in S" /> と素数 <InlineMath math="p" /> が存在して、すべての <InlineMath math="f \in R" /> で <InlineMath math="p" /> が <InlineMath math="f(x)" /> を割る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in S" /> に対し <InlineMath math="I_x = \{ f(x) \mid f \in R \}" /> は <InlineMath math="\mathbb{Z}" /> の部分群である。すべての <InlineMath math="x" /> で <InlineMath math="I_x = \mathbb{Z}" /> ならば、<InlineMath math="f_x(x) = 1" /> となる <InlineMath math="f_x \in R" /> がある。このとき</p>
                <BlockMath math="\prod_{x \in S} (f_x - 1) = 0" />
                <p className="mt-2">である。展開すると <InlineMath math="\pm 1" /> が <InlineMath math="R" /> の元の積の和と等しくなるので <InlineMath math="1 \in R" /> となる。よって仮定のもとでは、ある <InlineMath math="x" /> で <InlineMath math="I_x \neq \mathbb{Z}" /> であり、<InlineMath math="I_x \subset p\mathbb{Z}" /> となる素数 <InlineMath math="p" /> がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題は、環の元を1つずつ作らなくても、定数 <InlineMath math="1" /> が環に属することを示せる点が便利です。各点と各素数について、値が割り切れない元を1つ見つければ十分になります。</p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (ソロモンの定理)">
                <p><InlineMath math="G" /> の自明指標は、準初等部分群 <InlineMath math="H" /> の置換指標 <InlineMath math="\mathrm{Ind}^G_H 1" /> の整数係数の一次結合で表される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>準初等部分群とその部分群についての <InlineMath math="\mathrm{Ind}_H 1" /> の整数結合全体を <InlineMath math="R" /> とする。<InlineMath math="\mathrm{Ind}_H 1 \cdot \mathrm{Ind}_K 1" /> は <InlineMath math="G/H \times G/K" /> の置換指標であり、軌道ごとに分けると <InlineMath math="H \cap x K x^{-1}" /> の置換指標の和だから、<InlineMath math="R" /> は積で閉じる。Lemma 3.5-1 により、各 <InlineMath math="g \in G" /> と素数 <InlineMath math="p" /> について、<InlineMath math="f(g)" /> が <InlineMath math="p" /> で割れない <InlineMath math="f \in R" /> を作ればよい。</p>
                <p className="mt-2"><InlineMath math="C" /> を <InlineMath math="\langle g \rangle" /> の元のうち位数が <InlineMath math="p" /> と素なものの群、<InlineMath math="N = N_G(C)" /> とする。<InlineMath math="N/C" /> のシロー <InlineMath math="p" /> 部分群で <InlineMath math="\langle g \rangle / C" /> を含むものの逆像を <InlineMath math="H" /> とする。<InlineMath math="H" /> は <InlineMath math="p" />-準初等群である。<InlineMath math="\mathrm{Ind}_H 1 (g)" /> は、<InlineMath math="g x H = x H" /> となる剰余類の個数である。そのとき <InlineMath math="x^{-1} C x \subset H" /> であり、<InlineMath math="H/C" /> は <InlineMath math="p" /> 群だから <InlineMath math="x^{-1} C x = C" />、すなわち <InlineMath math="x \in N" /> である。</p>
                <p className="mt-2">よって数えるのは <InlineMath math="\langle g \rangle" /> の <InlineMath math="N/H" /> への作用の不動点である。<InlineMath math="C" /> はここに自明に作用するので、<InlineMath math="p" /> 群 <InlineMath math="\langle g \rangle / C" /> の作用になり、不動点の個数は <InlineMath math="|N/H|" /> と <InlineMath math="p" /> を法として合同である（3-8 群論II の Proposition 1.4-1）。<InlineMath math="[N : H]" /> は <InlineMath math="p" /> と素だから、値は <InlineMath math="p" /> で割れない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の内容を、小さな群で確認しておきます。</p>

            <ContentBox type="example" title="Example 3.5-4 (3次対称群の場合)">
                <p><InlineMath math="S_3" /> はそれ自身が準初等群なので、定理は自明に成り立つ。一方、巡回部分群だけでは、Example 3.5-2 の通り有理数の係数が必要だった。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ブラウアーの誘導定理</h2>

            <p className="leading-relaxed">準初等群からさらに初等群に下げるために、2つの群論の事実を用意します。</p>

            <p className="leading-relaxed">ソロモンの定理は自明指標についての主張ですが、誘導指標の整数結合がイデアルをなすので、すべての指標に広がります。残る仕事は、準初等群の中で、初等群まで下がることです。</p>

            <ContentBox type="lemma" title="Lemma 3.5-2 (クリフォードの分解)">
                <p><InlineMath math="N" /> を <InlineMath math="G" /> の正規部分群、<InlineMath math="V" /> を <InlineMath math="G" /> の既約表現、<InlineMath math="\lambda" /> を <InlineMath math="\mathrm{Res}_N V" /> の既約成分とし、<InlineMath math="V_{\lambda}" /> を <InlineMath math="\lambda" /> と同型な成分の和、<InlineMath math="T = \{ g \mid \lambda^g \cong \lambda \}" /> とする。このとき <InlineMath math="V_{\lambda}" /> は <InlineMath math="T" /> の表現であり、<InlineMath math="V \cong \mathrm{Ind}^G_T V_{\lambda}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g V_{\lambda}" /> は、<InlineMath math="N" /> の表現として <InlineMath math="\lambda^g" /> に等型な成分である。和 <InlineMath math="\displaystyle \sum_g g V_{\lambda}" /> は不変なので <InlineMath math="V" /> に等しく、異なる型の成分の和は直和である。<InlineMath math="g V_{\lambda} = V_{\lambda}" /> となる条件は <InlineMath math="g \in T" /> である。よって <InlineMath math="V" /> は剰余類 <InlineMath math="G/T" /> でまとめた直和であり、Theorem 3.1-1 の全射 <InlineMath math="\mathrm{Ind}\, V_{\lambda} \to V" /> は次元が一致して同型になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の補題は、位数が互いに素な作用に関するものです。</p>

            <ContentBox type="lemma" title="Lemma 3.5-3 (互いに素な作用の分解)">
                <p><InlineMath math="C" /> を可換群、<InlineMath math="P" /> を位数が <InlineMath math="|C|" /> と素な群で <InlineMath math="C" /> に自己同型で作用するとする。<InlineMath math="x \cdot c" /> で作用を表し、<InlineMath math="[C, P]" /> を元 <InlineMath math="c (x \cdot c)^{-1}" /> で生成される部分群、<InlineMath math="Z" /> を <InlineMath math="P" /> で不動な元の群とすると、次が成り立つ。</p>
                <BlockMath math="C = [C, P] \, Z" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c \in C" /> に対し <InlineMath math="\displaystyle z = \prod_{x \in P} x \cdot c" /> とおくと、<InlineMath math="z \in Z" /> である。また</p>
                <BlockMath math="c^{|P|} = z \prod_{x \in P} c \, (x \cdot c)^{-1}" />
                <p className="mt-2">だから <InlineMath math="c^{|P|} \in Z [C, P]" /> である。<InlineMath math="|P|" /> は <InlineMath math="|C|" /> と素なので、<InlineMath math="c" /> は <InlineMath math="c^{|P|}" /> の冪であり、<InlineMath math="c \in Z [C, P]" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2つの補題は、どちらも表現論の外でも使われる基本的な事実です。これらを組み合わせて、定理を証明します。証明は長いですが、流れは、自明指標を初等群からの誘導に帰着し、次に初等群の指標を1次の指標に帰着する、という2段階です。</p>

            <ContentBox type="theorem" title="Theorem 3.5-3 (ブラウアーの誘導定理)">
                <p><InlineMath math="G" /> の任意の指標は、初等部分群の 1 次の指標を誘導した指標の、整数係数の一次結合で表される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>初等部分群の指標を誘導した指標の整数結合全体を <InlineMath math="I(G)" /> とする。Proposition 3.3-1 (3) により <InlineMath math="I(G)" /> は <InlineMath math="R(G)" /> のイデアルだから、<InlineMath math="1 \in I(G)" /> を示せばよい。ソロモンの定理と誘導の推移律（Corollary 3.1-1）により、<InlineMath math="G" /> が <InlineMath math="p" />-準初等群の場合に示せば十分である。<InlineMath math="|G|" /> に関する帰納法を使う。</p>
                <p className="mt-2"><InlineMath math="G = C P" />（<InlineMath math="C" /> は位数が <InlineMath math="p" /> と素な巡回正規部分群、<InlineMath math="P" /> は <InlineMath math="p" /> 群）が初等でないとする。<InlineMath math="Z = C" /> のうち <InlineMath math="P" /> の元と可換な元の群とし、<InlineMath math="E = Z \times P" /> とおく。<InlineMath math="Z" /> は <InlineMath math="G" /> の中心に含まれ、<InlineMath math="E" /> は初等な真部分群である。</p>
                <p className="mt-2"><InlineMath math="\mathrm{Ind}_E 1 = 1 + \Theta" /> と書ける（相互律から <InlineMath math="1" /> の重複度は1）。<InlineMath math="\Theta" /> の既約成分 <InlineMath math="\chi \neq 1" /> が、真部分群の指標の誘導であることを示す。<InlineMath math="\chi" /> は <InlineMath math="E" /> への制限で <InlineMath math="1" /> を含むので、中心に含まれる <InlineMath math="Z" /> は <InlineMath math="\chi" /> の核に入る。<InlineMath math="\chi" /> の <InlineMath math="C" /> への制限の成分 <InlineMath math="\lambda" /> をとる。もし <InlineMath math="\lambda" /> が <InlineMath math="P" /> の作用で不変ならば、<InlineMath math="\lambda" /> は <InlineMath math="[C, P]" /> 上で自明であり、<InlineMath math="Z" /> 上でも自明だから、Lemma 3.5-3 により <InlineMath math="\lambda = 1" /> となる。このとき <InlineMath math="\chi" /> は <InlineMath math="C" /> 上自明で、<InlineMath math="G/C \cong P" /> の指標となり、<InlineMath math="E" /> は <InlineMath math="G/C" /> に全射だから <InlineMath math="\chi = 1" /> となって矛盾する。</p>
                <p className="mt-2">よって <InlineMath math="\lambda" /> の固定部分群 <InlineMath math="T" /> は真部分群であり、Lemma 3.5-2 により <InlineMath math="\chi = \mathrm{Ind}_T \theta" /> である。<InlineMath math="T" /> も <InlineMath math="p" />-準初等群だから、帰納法の仮定で <InlineMath math="1 \in I(T)" /> であり、<InlineMath math="I(T)" /> はイデアルなので <InlineMath math="\theta \in I(T)" />、よって <InlineMath math="\chi \in I(G)" /> である。<InlineMath math="\mathrm{Ind}_E 1 \in I(G)" /> だから <InlineMath math="1 \in I(G)" /> となる。</p>
                <p className="mt-2">最後に、初等群 <InlineMath math="E = C \times P" /> の既約指標 <InlineMath math="\chi" /> が、部分群の 1 次の指標の誘導であることを、位数の帰納法で示す。<InlineMath math="\chi" /> が忠実でなければ剰余群の指標になり、剰余群も初等群だから帰納法が使える。忠実で次数が <InlineMath math="2" /> 以上とする。<InlineMath math="E / Z(E) \cong P / Z(P)" /> は自明でない <InlineMath math="p" /> 群なので、中心が自明でない（3-8 群論II の Theorem 1.4-3）。その非自明な元の代表 <InlineMath math="a" /> をとると、<InlineMath math="A = \langle Z(E), a \rangle" /> は可換な正規部分群で、中心に含まれない。<InlineMath math="\mathrm{Res}_A \chi" /> が1つの型の成分だけならば、<InlineMath math="A" /> はスカラーで作用し、忠実性から <InlineMath math="A" /> は中心に含まれてしまう。よって Lemma 3.5-2 により、<InlineMath math="\chi" /> は真部分群の既約指標の誘導である。真部分群も初等群だから、帰納法と誘導の推移律で主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の意味は、指標の問題を、初等群の 1 次の指標という最も単純なものに帰着できることです。</p>

            <ContentBox type="corollary" title="Corollary 3.5-1 (仮想指標の判定)">
                <p>類関数 <InlineMath math="\alpha" /> が仮想指標であるためには、すべての初等部分群への制限が仮想指標であることが必要十分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は明らかである。定理により <InlineMath math="\displaystyle 1 = \sum_i a_i \mathrm{Ind}_{E_i} \lambda_i" />（<InlineMath math="a_i \in \mathbb{Z}" />、<InlineMath math="E_i" /> は初等）と書く。両辺に <InlineMath math="\alpha" /> を掛けて Proposition 3.3-1 (3) を使うと</p>
                <BlockMath math="\alpha = \sum_i a_i \, \mathrm{Ind}_{E_i} (\lambda_i \cdot \mathrm{Res}\, \alpha)" />
                <p className="mt-2">となる。仮定により右辺は仮想指標である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この判定法は、ある類関数が指標かどうかを、小さな部分群の上だけで確かめられる、という点で強力です。</p>

            <ContentBox type="example" title="Example 3.5-5 (判定法の確認)">
                <p><InlineMath math="S_3" /> の初等部分群は巡回部分群である。単位元と3次巡回置換で <InlineMath math="0" />、互換で <InlineMath math="1" /> の類関数は、<InlineMath math="C_2" /> への制限の係数が <InlineMath math="\pm 1/2" /> だから、仮想指標ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">こうして、この章の目標であった2つの誘導定理が得られました。次の章では、対称群という具体的な群の既約表現を、すべて構成します。</p>

            <ContentBox type="remark" title="ブラウアーの定理の応用">
                <p>ブラウアーは1947年にこの定理を証明し、アルティンの L 関数が複素平面全体で有理型関数に接続されることを示しました。アルティンの定理では、L 関数の適当な冪が有理型であることしか分かりませんが、整数係数の表示により、この制限が取り除かれます。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの定理は、どちらの部分群の族を使えるかと、どの係数を許すかの取引になっています。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>仮想指標の全体は環をなし、指標環という。</li>
                    <li>アルティンの定理: 指標は、巡回部分群からの誘導指標の有理数結合である。</li>
                    <li>ソロモンの定理: 自明指標は、準初等部分群の置換指標の整数結合である。</li>
                    <li>ブラウアーの定理: 指標は、初等部分群の 1 次の指標の誘導の整数結合である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
