import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_5_5() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまで、係数は複素数体でした。体の標数が群の位数を割ると、平均化の操作ができなくなり、マシュケの定理は成り立ちません。表現は既約表現の直和に分解せず、指標も表現を区別できなくなります。この状況を扱うのがモジュラー表現論です。この節では、その入り口として、単純加群の個数を数え、複素数値の指標の代わりになるブラウアー指標を導入します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全可約性の破れと組成因子</h2>

            <p className="leading-relaxed">以下、<InlineMath math="p" /> を素数、<InlineMath math="k" /> を有限体 <InlineMath math="\mathbb{F}_p" /> の代数閉包とし、<InlineMath math="A = k[G]" /> とします。</p>

            <ContentBox type="example" title="Example 5.5-1 (素数位数の巡回群)">
                <p><InlineMath math="G = C_p" /> の生成元を <InlineMath math="\displaystyle \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> に移す <InlineMath math="k" /> 上の表現は、<InlineMath math="p" /> 乗が単位行列だから定まる。固有ベクトルは第1座標軸だけなので、不変な補空間はない。</p>
            </ContentBox>

            <p className="leading-relaxed">この現象は、群環全体で起こります。</p>

            <ContentBox type="proposition" title="Proposition 5.5-1 (非半単純性)">
                <p><InlineMath math="p" /> が <InlineMath math="|G|" /> を割るならば、<InlineMath math="k[G]" /> は半単純でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \nu = \sum_{g} g" /> は <InlineMath math="g \nu = \nu" /> を満たすので、<InlineMath math="k \nu" /> は部分加群である。補加群があれば、射影 <InlineMath math="\pi : k[G] \to k\nu" /> がある。<InlineMath math="\pi(g) = g \pi(e) = \pi(e)" /> だから <InlineMath math="\pi(\nu) = |G| \pi(e) = 0" /> となり、<InlineMath math="\pi(\nu) = \nu" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">半単純でない場合でも、表現は単純な部品の積み重ねとして理解できます。まず、単純加群について調べます。</p>

            <ContentBox type="proposition" title="Proposition 5.5-2 (p群の単純加群)">
                <p><InlineMath math="G" /> が <InlineMath math="p" /> 群ならば、<InlineMath math="k[G]" /> の単純加群は、自明な 1 次の加群だけである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V" /> を単純加群、<InlineMath math="v \neq 0" /> とする。<InlineMath math="gv" /> 全体で生成される加法群 <InlineMath math="M" /> は、有限個の元の <InlineMath math="\mathbb{F}_p" /> 係数の結合だから、有限で位数は <InlineMath math="p" /> の冪である。<InlineMath math="p" /> 群 <InlineMath math="G" /> の <InlineMath math="M" /> への作用の不動点の個数は <InlineMath math="|M|" /> と <InlineMath math="p" /> を法として合同で（3-8 群論II の Proposition 1.4-1）、<InlineMath math="0" /> を含むので、<InlineMath math="0" /> でない不動点 <InlineMath math="u" /> がある。<InlineMath math="ku" /> は部分加群だから <InlineMath math="V = ku" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">p 群については、正標数の表現は、単純な部品がただ1種類しかないという極端な状況になります。表現の違いは、部品の種類ではなく、積み重ね方だけに現れます。最も小さい場合を書き下してみます。</p>

            <ContentBox type="example" title="Example 5.5-2 (位数2の群)">
                <p><InlineMath math="p = 2" />、<InlineMath math="G = C_2" /> とする。単純加群は自明な加群だけで、群環 <InlineMath math="k[C_2]" /> は、その加群が2段に積み重なった2次元の加群である。</p>
            </ContentBox>

            <p className="leading-relaxed">一般の群環の単純加群を数えるために、根基を使います。</p>

            <ContentBox type="lemma" title="Lemma 5.5-1 (根基と半単純商)">
                <p>すべての単純 <InlineMath math="A" />-加群を <InlineMath math="0" /> にする <InlineMath math="A" /> の元の全体を <InlineMath math="J" /> とする。このとき <InlineMath math="J" /> は冪零な両側イデアルで、単純加群の代表を <InlineMath math="S_1, \ldots, S_s" /> とすると、次の同型がある。</p>
                <BlockMath math="A / J \cong \mathrm{End}_k(S_1) \times \cdots \times \mathrm{End}_k(S_s)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> の組成列 <InlineMath math="A = A_0 \supset A_1 \supset \cdots \supset A_m = 0" /> の各因子は単純だから、<InlineMath math="J A_i \subset A_{i+1}" /> である。よって <InlineMath math="J^m = 0" /> である。</p>
                <p className="mt-2">次元が有限だから、有限個の単純加群と元を使って <InlineMath math="A/J" /> は単純加群の直和に埋め込める。よって <InlineMath math="A/J" /> は半単純であり（3-9 環論 の Corollary 12.1-1）、アルティン＝ウェダーバーンの定理（3-9 環論 の Theorem 12.2-1）により行列環の直積になる。<InlineMath math="k" /> は代数閉体だから、現れる斜体は <InlineMath math="k" /> である。単純加群は各因子の列ベクトルの空間であり、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題により、単純加群の情報は、群環を根基で割った半単純な環にすべて含まれます。根基は、表現が直和に分解しないという現象を引き受ける部分です。根基を具体的に計算できる例を見ておきます。</p>

            <ContentBox type="example" title="Example 5.5-3 (位数3の群)">
                <p><InlineMath math="p = 3" />、<InlineMath math="G = C_3" /> では、<InlineMath math="k[C_3] \cong k[x]/(x-1)^3" /> である。<InlineMath math="J = (x - 1)" /> で、<InlineMath math="J^3 = 0" />、<InlineMath math="A/J \cong k" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単純加群の個数</h2>

            <p className="leading-relaxed">複素数の場合、単純加群の個数は共役類の個数でした。正標数では、位数が <InlineMath math="p" /> と素な元の共役類だけを数えます。<InlineMath math="g" /> の位数が <InlineMath math="p" /> と素のとき、<InlineMath math="g" /> を <InlineMath math="p" /> <b>正則元</b>（<InlineMath math="p" />-regular element）といいます。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (ブラウアーの定理)">
                <p><InlineMath math="k[G]" /> の単純加群の同型類の個数は、<InlineMath math="G" /> の <InlineMath math="p" /> 正則元の共役類の個数に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="ab - ba" /> の張る空間を <InlineMath math="K" /> とし、<InlineMath math="T = \{ a \mid a^{p^m} \in K \}" />（ある <InlineMath math="m" />）とする。<InlineMath math="(a + b)^p" /> を展開した語は、巡回して並べ替えた組ごとに <InlineMath math="K" /> を法として等しいので、<InlineMath math="(a+b)^p \equiv a^p + b^p" /> である。また <InlineMath math="a \in K" /> なら <InlineMath math="a^p \in K" /> である。よって <InlineMath math="T" /> は部分空間である。</p>
                <p className="mt-2">行列環では <InlineMath math="K" /> はトレースが <InlineMath math="0" /> の行列の全体で、<InlineMath math="\mathrm{tr}(a^p) = (\mathrm{tr}\, a)^p" /> だから <InlineMath math="T = K" /> である。<InlineMath math="J" /> は冪零で <InlineMath math="T" /> に含まれるので、Lemma 5.5-1 により <InlineMath math="A/T" /> の次元は <InlineMath math="s" /> である。</p>
                <p className="mt-2">一方 <InlineMath math="g = s' u" />（<InlineMath math="s'" /> は <InlineMath math="p" /> 正則、<InlineMath math="u" /> は位数が <InlineMath math="p" /> の冪、可換）と分解すると、<InlineMath math="m" /> が大きいとき <InlineMath math="(g - s')^{p^m} = g^{p^m} - s'^{p^m} = 0" /> だから <InlineMath math="g \equiv s' \pmod T" /> である。共役な元は <InlineMath math="K" /> を法として等しい。よって <InlineMath math="p" /> 正則類の代表 <InlineMath math="s_1, \ldots, s_r" /> が <InlineMath math="A/T" /> を張る。</p>
                <p className="mt-2"><InlineMath math="\displaystyle \sum c_j s_j \in T" /> とする。<InlineMath math="K" /> は、各共役類で係数の和が <InlineMath math="0" /> の元の全体である。<InlineMath math="m" /> を大きく、かつ <InlineMath math="s_j^{p^m} = s_j" /> となるようにとると、<InlineMath math="\displaystyle \sum c_j^{p^m} s_j \in K" /> だから、すべての <InlineMath math="c_j = 0" /> である。よって <InlineMath math="\dim A/T = r" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明では、同じ空間の次元を、行列環への分解と、群の元による生成という2つの方向から数えました。複素数の場合の「単純加群の個数は共役類の個数に等しい」という事実も、同じ考え方で理解できます。小さい群で個数を確かめます。</p>

            <ContentBox type="example" title="Example 5.5-4 (3次対称群の単純加群の個数)">
                <p><InlineMath math="S_3" /> の <InlineMath math="2" /> 正則類は単位元と3次巡回置換の2つ、<InlineMath math="3" /> 正則類は単位元と互換の2つである。標数 <InlineMath math="2" /> では自明な加群と <InlineMath math="2" /> 次の加群、標数 <InlineMath math="3" /> では自明な加群と符号の加群が単純加群である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ブラウアー指標</h2>

            <p className="leading-relaxed">正標数の体に値をもつトレースは、次元の情報を <InlineMath math="p" /> を法としてしか持ちません。そこで、固有値を複素数の 1 の冪根に持ち上げます。<InlineMath math="|G| = p^a m" />（<InlineMath math="p \nmid m" />）とし、<InlineMath math="\zeta = e^{2\pi i / m}" />、<InlineMath math="r : \mathbb{Z}[\zeta] \to k" /> を <InlineMath math="r(\zeta)" /> が <InlineMath math="k" /> の原始 <InlineMath math="m" /> 乗根となる環準同型とします。このような <InlineMath math="r" /> は、<InlineMath math="\mathbb{Z}[\zeta]" /> が円分多項式 <InlineMath math="\Phi_m" /> を法とする多項式環であること（3-10 体論I の Theorem 6.1-1）から存在し、<InlineMath math="1" /> の <InlineMath math="m" /> 乗根の間の全単射を与えます。</p>

            <ContentBox type="definition" title="Definition 5.5-1 (ブラウアー指標)">
                <p><InlineMath math="k[G]" />-加群 <InlineMath math="V" /> と <InlineMath math="p" /> 正則元 <InlineMath math="s" /> に対し、<InlineMath math="s" /> の固有値を <InlineMath math="r" /> で複素数の 1 の冪根に持ち上げた数の和を <InlineMath math="\varphi_V(s)" /> とする。<InlineMath math="p" /> 正則元の上の類関数 <InlineMath math="\varphi_V" /> を <InlineMath math="V" /> の<b>ブラウアー指標</b>（Brauer character）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-5 (3次対称群の標数3の置換表現)">
                <p>標数 <InlineMath math="3" /> で置換表現 <InlineMath math="k^3" /> を考える。<InlineMath math="\varphi" /> の値は単位元で <InlineMath math="3" />、互換で <InlineMath math="1" /> である。自明と符号の指標は <InlineMath math="(1,1)" /> と <InlineMath math="(1,-1)" /> なので、<InlineMath math="\varphi = 2 \cdot (1,1) + 1 \cdot (1,-1)" /> となる。組成因子は自明が2個、符号が1個である。</p>
            </ContentBox>

            <p className="leading-relaxed">組成因子の個数が指標から読み取れるのは、次の性質のためです。部分加群 <InlineMath math="U \subset V" /> があれば、固有値の集まりを考えて <InlineMath math="\varphi_V = \varphi_U + \varphi_{V/U}" /> となります。そして、単純加群のブラウアー指標は一次独立です。</p>

            <ContentBox type="theorem" title="Theorem 5.5-2 (ブラウアー指標の基底性)">
                <p>単純加群 <InlineMath math="S_1, \ldots, S_s" /> のブラウアー指標は、<InlineMath math="p" /> 正則元の共役類上の複素数値関数の空間の基底である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.5-1 により、個数は次元に等しい。<InlineMath math="s" /> 次正方行列 <InlineMath math="\Phi = (\varphi_{S_i}(s_j))" /> の成分は <InlineMath math="\mathbb{Z}[\zeta]" /> に属し、<InlineMath math="r(\Phi)" /> の成分は <InlineMath math="\mathrm{tr}(s_j \mid S_i)" /> である。関数 <InlineMath math="a \mapsto \mathrm{tr}(a \mid S_i)" /> は、Lemma 5.5-1 の全射性から一次独立で、<InlineMath math="T" /> の上で <InlineMath math="0" /> になる。<InlineMath math="A/T" /> は <InlineMath math="s_1, \ldots, s_s" /> で張られるので、行列 <InlineMath math="(\mathrm{tr}(s_j \mid S_i))" /> は正則である。よって <InlineMath math="r(\det \Phi) \neq 0" /> となり <InlineMath math="\det \Phi \neq 0" /> である。したがって指標は一次独立である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">基底であることが分かったので、ある加群のブラウアー指標を単純加群の指標の一次結合で表すと、係数はただ1通りに決まります。直和に分解できない加群についても、含まれる部品の個数は指標から読み取れます。</p>

            <ContentBox type="corollary" title="Corollary 5.5-1 (組成因子の一意性)">
                <p>有限次元の <InlineMath math="k[G]" />-加群の組成因子の重複度は、組成列の取り方によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>組成列に沿って <InlineMath math="\displaystyle \varphi_V = \sum_i m_i \varphi_{S_i}" />（<InlineMath math="m_i" /> は <InlineMath math="S_i" /> の現れる回数）となる。一次独立性から <InlineMath math="m_i" /> は <InlineMath math="\varphi_V" /> で決まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系により、組成因子を調べるには、組成列を実際に作る必要はなく、指標の値を比べれば十分です。複素数体上の場合と同じように、指標表にあたるブラウアー指標の表を用意しておけば、分解は連立一次方程式を解くだけになります。</p>

            <ContentBox type="example" title="Example 5.5-6 (標数2の3次対称群)">
                <p>標数 <InlineMath math="2" /> の 2 次の単純加群では、3次巡回置換の固有値は 1 の原始3乗根2つなので、ブラウアー指標は単位元と3次巡回置換の順に <InlineMath math="(2, -1)" /> である。自明指標 <InlineMath math="(1, 1)" /> とともに基底になる。</p>
            </ContentBox>

            <p className="leading-relaxed">ブラウアー指標は、正標数の表現を複素数の計算に戻す橋です。本節では扱いませんが、複素表現の指標を <InlineMath math="p" /> 正則元に制限すると、単純加群のブラウアー指標の非負整数結合になることが知られています。その係数を並べた行列は分解行列と呼ばれ、複素表現と正標数の表現を結び付けます。</p>

            <ContentBox type="remark" title="ブロックと不足群">
                <p>ブラウアーは、群環を直既約な両側イデアルに分解して得られるブロックを研究し、各ブロックに不足群と呼ばれる <InlineMath math="p" /> 部分群を対応させました。この理論は、有限単純群の分類でも重要な役割を果たしました。現在も、アルペリン予想やブルーエ予想など、多くの問題が研究されています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で扱ったのは、モジュラー表現論の最初の部分です。加群の拡大の仕方、直既約な加群の分類、ブロックの構造などは、さらに先の話題になります。直既約な加群の型が無限に多くなる場合もあり、複素数体上とは様子が大きく異なります。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>標数が群の位数を割ると、群環は半単純でない。</li>
                    <li><InlineMath math="p" /> 群の正標数の単純加群は、自明な加群だけである。</li>
                    <li>単純加群の個数は、<InlineMath math="p" /> 正則な共役類の個数に等しい（Theorem 5.5-1）。</li>
                    <li>ブラウアー指標は組成因子の情報をもち、単純加群の指標は基底をなす。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
