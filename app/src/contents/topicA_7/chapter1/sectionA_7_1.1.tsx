import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function ClassicalCiphersAndTheirCryptanalysis() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">暗号とは、第三者に読まれては困る情報を、決められた鍵をもつ人だけが読める形に変える技術です。この科目では、現代の暗号を、定義と証明を重ねて学びます。その出発点として、この節では、数千年にわたって使われてきた古典暗号を見ます。シーザー暗号、換字式暗号、ヴィジュネル暗号は、どれも文字を数として扱い、足し算や置換で文字をずらす仕組みです。</p>

            <p className="leading-relaxed">古典暗号は、今では簡単に破れます。しかし、どのように破れるのかを知ることは、「安全とは何か」を考える最初の手がかりになります。この節では、暗号を作る側の仕組みだけでなく、破る側の手順である頻度解析と一致指数も扱います。鍵の個数が多いだけでは安全にならないことが、次節以降で安全性を定義する動機になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シーザー暗号と換字式暗号</h2>

            <p className="leading-relaxed">アルファベット 26 文字に、A を 0、B を 1、…、Z を 25 と番号を付けると、文字は <InlineMath math="\mathbb{Z}_{26} = \mathbb{Z}/26\mathbb{Z}" /> の元と同一視できます。文字を同じ幅だけずらす暗号が、古代ローマのユリウス・カエサルが使ったとされるシーザー暗号（Caesar cipher）です。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (シーザー暗号)">
                <p>文字を <InlineMath math="\mathbb{Z}_{26}" /> の元と同一視する。<b>シーザー暗号（Caesar cipher）</b>は、鍵 <InlineMath math="k \in \mathbb{Z}_{26}" /> に対して、平文の各文字 <InlineMath math="m" /> を暗号文の文字</p>
                <BlockMath math="c = m + k \bmod 26" />
                <p>に置き換える暗号である。復号は、鍵 <InlineMath math="-k" /> で同じ操作を行う。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (鍵 3 のシーザー暗号)">
                <p>鍵 <InlineMath math="k = 3" /> で、平文 HELLO を暗号化する。H、E、L、L、O の番号は 7、4、11、11、14 で、3 を足すと 10、7、14、14、17 になる。これは K、H、O、O、R なので、暗号文は KHOOR である。</p>
                <p className="mt-2">復号は、鍵 <InlineMath math="-3 \equiv 23" /> で同じ操作を行う。K、H、O、O、R の番号 10、7、14、14、17 から 3 を引くと、7、4、11、11、14 となり、HELLO に戻る。</p>
            </ContentBox>

            <p className="leading-relaxed">シーザー暗号の鍵は 26 通りしかなく、すべて試せば解読できます。鍵の個数を増やすために、文字ごとに別々の置き換えを許す方法が、換字（かんじ）式暗号です。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (換字式暗号)">
                <p><b>換字式暗号（substitution cipher）</b>は、鍵を <InlineMath math="\mathbb{Z}_{26}" /> 上の全単射（置換） <InlineMath math="\pi" /> とし、平文の各文字 <InlineMath math="m" /> を <InlineMath math="\pi(m)" /> に置き換える暗号である。復号は逆置換 <InlineMath math="\pi^{-1}" /> による。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (キーボード順の換字)">
                <p>A、B、C、…、Z を、QWERTYUIOPASDFGHJKLZXCVBNM の順の文字に写す置換 <InlineMath math="\pi" /> を考える。すなわち <InlineMath math="\pi(\mathrm{A}) = \mathrm{Q}" />、<InlineMath math="\pi(\mathrm{B}) = \mathrm{W}" />、<InlineMath math="\pi(\mathrm{C}) = \mathrm{E}" /> である。平文 HELLOWORLD を暗号化すると、H は I、E は T、L は S、O は G、W は V、R は K に写り、暗号文は ITSSGVGKSR になる。</p>
                <p className="mt-2">鍵の個数は、26 文字の置換の個数 <InlineMath math="26! = 403291461126605635584000000" /> で、約 <InlineMath math="4.03 \times 10^{26}" /> である。シーザー暗号の鍵の個数 26 に比べて、桁違いに多い。</p>
            </ContentBox>

            <p className="leading-relaxed">鍵が <InlineMath math="10^{26}" /> 個を超えれば、1 つずつ試す方法は現実的ではありません。それでも換字式暗号は簡単に破れます。暗号文の文字ごとの出現回数が、平文の出現回数をそのまま写しているからです。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (換字式暗号は出現回数を保つ)">
                <p>換字式暗号で、平文の文字 <InlineMath math="a" /> の出現回数と、暗号文の文字 <InlineMath math="\pi(a)" /> の出現回数は、すべての文字 <InlineMath math="a" /> について等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>暗号文の位置 <InlineMath math="i" /> の文字は、平文の位置 <InlineMath math="i" /> の文字 <InlineMath math="m_i" /> に対する <InlineMath math="\pi(m_i)" /> である。<InlineMath math="\pi" /> は単射なので、<InlineMath math="\pi(m_i) = \pi(a)" /> となるのは <InlineMath math="m_i = a" /> のときに限る。したがって、暗号文で <InlineMath math="\pi(a)" /> が現れる位置の集合は、平文で <InlineMath math="a" /> が現れる位置の集合に等しく、出現回数が一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">自然な文章では、文字の出現回数に大きな偏りがあります。英語では E が最も多く、次に T、A、O などが続きます。この偏りが、暗号文にそのまま残ります。これが頻度解析（frequency analysis）の原理で、シーザー暗号なら、最頻の文字から鍵が一度に決まります。</p>

            <ContentBox type="example" title="Example 1.1-3 (頻度解析によるシーザー暗号の解読)">
                <p>次の暗号文が、英文をシーザー暗号で暗号化したものだと分かっているとする。</p>
                <BlockMath math="\text{TLLATLHAAOLVSKIYPKNLHAUVVUAOLTLZZHNLPZLUJYFWALKIFZOPMA}" />
                <p>54 文字のうち、文字ごとの出現回数は、L が 10 回、A が 7 回、Z が 4 回で、他の文字は 3 回以下である。英語で最も多い文字は E なので、暗号文の最頻文字 L が E に対応すると推測する。L の番号は 11、E の番号は 4 で、差は <InlineMath math="11 - 4 = 7" /> である。鍵を <InlineMath math="k = 7" /> として復号すると、次の平文が得られる。</p>
                <BlockMath math="\text{MEETMEATTHEOLDBRIDGEATNOONTHEMESSAGEISENCRYPTEDBYSHIFT}" />
                <p>意味のある英文が得られたので、この鍵は正しい。</p>
            </ContentBox>

            <p className="leading-relaxed">この暗号文の出現回数をグラフにすると、L が突出していることが分かります。平文では E が 10 回、T が 7 回、S が 4 回で最も多く、暗号文では、それぞれ 7 だけずれた L、A、Z が、同じ回数で現れています。</p>

            <Figure label="Figure 1.1-1" caption={<>Example 1.1-3 の暗号文の、文字ごとの出現回数。赤い棒が、最頻の L と、次に多い A、Z である。それぞれ平文の E、T、S を 7 だけずらした文字で、頻度の偏りがそのまま残っている。</>}>
                <Fig1_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヴィジュネル暗号</h2>

            <p className="leading-relaxed">頻度解析に対抗するには、同じ平文の文字が、位置によって異なる暗号文の文字になる必要があります。ヴィジュネル暗号は、短い鍵語を繰り返し使い、位置ごとにずらす幅を変えることで、これを実現します。16 世紀のフランスの外交官ブレーズ・ド・ヴィジュネルにちなむ名で、長い間「解読不能の暗号」とよばれました。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (ヴィジュネル暗号)">
                <p><b>ヴィジュネル暗号（Vigenère cipher）</b>は、鍵を長さ <InlineMath math="m" /> の文字列 <InlineMath math="k = (k_0, k_1, \ldots, k_{m-1}) \in \mathbb{Z}_{26}^m" /> とし、平文 <InlineMath math="m_0 m_1 \cdots m_{n-1}" /> の <InlineMath math="i" /> 番目の文字を</p>
                <BlockMath math="c_i = m_i + k_{i \bmod m} \bmod 26" />
                <p>に置き換える暗号である。<InlineMath math="m" /> を鍵長といい、鍵の文字列を鍵語という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (鍵語 LEMON)">
                <p>鍵語 LEMON（<InlineMath math="m = 5" />）で、平文 ATTACKATDAWN を暗号化する。鍵語を繰り返して並べると LEMONLEMONLE で、文字ごとの和は次のとおりである。</p>
                <BlockMath math="\begin{aligned} \mathrm{A} + \mathrm{L} &= 0 + 11 = 11 = \mathrm{L} \\ \mathrm{T} + \mathrm{E} &= 19 + 4 = 23 = \mathrm{X} \\ \mathrm{T} + \mathrm{M} &= 19 + 12 = 31 \equiv 5 = \mathrm{F} \end{aligned}" />
                <p>同様に続けると、暗号文 LXFOPVEFRNHR が得られる。平文の T は、位置によって X、F、E など、異なる文字に写っている。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ文字が違う文字になるので、単純な頻度解析は通用しません。しかし、鍵長が分かると、問題は簡単になります。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (鍵長が分かればシーザー暗号に帰着する)">
                <p>鍵長 <InlineMath math="m" /> のヴィジュネル暗号の暗号文を、位置を <InlineMath math="m" /> で割った余りが <InlineMath math="j" /> のものだけ集めた列を <InlineMath math="C_j" /> とすると、<InlineMath math="C_j" /> は、鍵 <InlineMath math="k_j" /> のシーザー暗号による、平文の対応する列の暗号文である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>位置 <InlineMath math="i \equiv j \pmod m" /> では、<InlineMath math="c_i = m_i + k_j" /> で、ずらす幅が <InlineMath math="k_j" /> に固定されている。したがって、これらの位置の暗号文の文字は、対応する平文の文字を、同じ幅 <InlineMath math="k_j" /> だけずらしたものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題によって、鍵長さえ分かれば、各列に頻度解析を使えます。具体的な暗号文で、手順を追ってみましょう。</p>

            <ContentBox type="example" title="Example 1.1-5 (鍵長 3 の暗号文の解読)">
                <p>英文を、鍵長 3 のヴィジュネル暗号で暗号化した、次の暗号文（101 文字）を得たとする。</p>
                <BlockMath math="\begin{aligned} &\text{WIRRIPOAYCERSQCGLCXXFOITORGXKQOIKOHRYFCDLC} \\ &\text{ORBYJRRIBKCYXHRRIPOAYCRMDLGXKCVWCDSCHTCMXD} \\ &\text{BSKDLCCIYDLCXMERX} \end{aligned}" />
                <p>鍵長を 3 と仮定して、位置を 3 で割った余りが 0、1、2 の文字を集めた 3 つの列を作る。各列で最も多い文字は、列 0 が O（7 回）、列 1 が I（7 回）、列 2 が C（10 回）である。英語の最頻文字 E に対応するとして、鍵の各文字を求める。</p>
                <BlockMath math="\begin{aligned} k_0 &= \mathrm{O} - \mathrm{E} = 14 - 4 = 10 = \mathrm{K} \\ k_1 &= \mathrm{I} - \mathrm{E} = 8 - 4 = 4 = \mathrm{E} \\ k_2 &= \mathrm{C} - \mathrm{E} = 2 - 4 \equiv 24 = \mathrm{Y} \end{aligned}" />
                <p>鍵語は KEY である。これで復号すると、平文 METHEREWASATIMEWHENTHEEVENINGSEEMED… が得られ、意味のある英文になる。</p>
            </ContentBox>

            <p className="leading-relaxed">この例では、鍵長 3 を最初から仮定しました。実際の解読では、鍵長も分かりません。次の項では、鍵長を数値で推定する方法を学びます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一致指数による鍵長の推定</h2>

            <p className="leading-relaxed">頻度の偏りは、文字列から 2 文字を選んだとき、それが同じ文字である確率として測れます。英語のように偏りのある文章では、この確率は大きく、一様ランダムな文字列では小さくなります。この量を、一致指数とよびます。</p>

            <ContentBox type="definition" title="Definition 1.1-4 (一致指数)">
                <p>長さ <InlineMath math="n" /> の文字列で、文字 <InlineMath math="a" /> が <InlineMath math="n_a" /> 回現れるとする。この文字列の<b>一致指数（index of coincidence）</b>を</p>
                <BlockMath math="\mathrm{IC} = \frac{\displaystyle \sum_{a} n_a (n_a - 1)}{n(n-1)}" />
                <p>と定める。これは、相異なる位置の 2 つを選んだとき、2 つの文字が一致する割合である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-6 (一致指数の計算)">
                <p>20 文字の文字列 MEETMEATTHEOLDBRIDGE では、E が 5 回、T が 3 回、M と D が 2 回ずつ、他の文字が 1 回ずつ現れる。回数が 1 の文字は <InlineMath math="n_a(n_a - 1) = 0" /> を与えるので、和は <InlineMath math="5 \cdot 4 + 3 \cdot 2 + 2 \cdot 1 + 2 \cdot 1 = 30" /> で、</p>
                <BlockMath math="\mathrm{IC} = \frac{30}{20 \cdot 19} = \frac{30}{380} \approx 0.079" />
                <p>である。一様ランダムな文字列では、各文字が確率 <InlineMath math="1/26" /> で現れるので、一致指数は <InlineMath math="1/26 \approx 0.038" /> 付近になる。</p>
            </ContentBox>

            <p className="leading-relaxed">一致指数の値は、文字列がどのような分布から生まれたかを反映します。次の命題は、その期待値を、文字の確率で表します。なお、ここでの確率は、高校の数学で扱う確率と同じ意味で使い、§1.2 で改めて整理します。</p>

            <ContentBox type="proposition" title="Proposition 1.1-3 (一致指数の期待値)">
                <p>文字列の各文字が、互いに独立に、文字 <InlineMath math="a" /> を確率 <InlineMath math="p_a" /> で選んだものであるとき、一致指数の期待値は</p>
                <BlockMath math="E[\mathrm{IC}] = \sum_{a} p_a^2" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>位置 <InlineMath math="i \ne j" /> の順序つきの対 <InlineMath math="(i, j)" /> を考える。分子の和 <InlineMath math="\displaystyle \sum_a n_a(n_a - 1)" /> は、2 つの位置の文字が一致する順序つきの対の個数に等しい。そのような対は全部で <InlineMath math="n(n-1)" /> 個あり、各対の文字が一致する確率は、独立性から <InlineMath math="\displaystyle \sum_a p_a \cdot p_a = \sum_a p_a^2" /> である。期待値の線形性から、一致する対の個数の期待値は <InlineMath math="\displaystyle n(n-1)\displaystyle \sum_a p_a^2" /> で、<InlineMath math="n(n-1)" /> で割ると主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一様な分布では <InlineMath math="\sum p_a^2 = 26 \cdot (1/26)^2 = 1/26 \approx 0.038" /> です。英語の文字の出現確率（E が約 12.7%、T が約 9.1%、…）を 2 乗して足すと、約 0.0655 になります。この差を使って、ヴィジュネル暗号の鍵長を調べられます。</p>

            <p className="leading-relaxed">鍵長 <InlineMath math="m" /> を仮定して、暗号文を <InlineMath math="m" /> 個の列に分けます。仮定が正しければ、各列はシーザー暗号の暗号文なので、頻度の偏りが残り、一致指数が英語の値 0.0655 に近くなります。仮定が間違っていれば、各列には異なる鍵でずらした文字が混ざり、一致指数は 0.038 に近づきます。Example 1.1-5 の暗号文で、鍵長を 1 から 6 と仮定して、各列の一致指数の平均をとると、次のようになります。</p>

            <ContentBox type="remark" title="カシスキー検査とフリードマン検査">
                <p>Example 1.1-5 の暗号文では、鍵長の仮定が <InlineMath math="m = 1, 2, 3, 4, 5, 6" /> のとき、列ごとの一致指数の平均は、順に <InlineMath math="0.059, 0.061, 0.096, 0.062, 0.039, 0.096" /> になります。<InlineMath math="m = 3" /> と、その倍数 <InlineMath math="m = 6" /> で、突出して大きな値になっています。文字数が 101 と少ないため、値には揺らぎがあります。</p>
                <p className="mt-2">鍵長を推定する方法には、19 世紀にカシスキー（Kasiski）が考案した、暗号文中で繰り返される文字列の間隔の公約数を調べる方法もあります。ここで見た一致指数による方法は、20 世紀の前半にフリードマン（Friedman）が整えました。ヴィジュネル暗号は、鍵語が短いかぎり、このように破れます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で見たように、古典暗号は、「文字の偏りが暗号文に残る」ことが原因で破られました。では、暗号が破れないことを、どのように定式化すればよいでしょうか。次の節 §1.2 では、暗号方式を数学的に定義し直し、§1.3 で、情報が漏れない条件を明確にします。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>シーザー暗号は、文字を <InlineMath math="\mathbb{Z}_{26}" /> の元とみて鍵 <InlineMath math="k" /> を足す暗号で、鍵は 26 通りしかない（Definition 1.1-1）。</li>
                    <li>換字式暗号は、鍵が 26 文字の置換で <InlineMath math="26!" /> 通りあるが、文字の出現回数を保つので、頻度解析で破れる（Proposition 1.1-1）。</li>
                    <li>ヴィジュネル暗号は、鍵長が分かれば、列ごとにシーザー暗号の解読に帰着する（Proposition 1.1-2）。</li>
                    <li>一致指数の期待値は <InlineMath math="\sum p_a^2" /> で、鍵長の推定に使える（Proposition 1.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
