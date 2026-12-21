import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RingLweAndEfficiency() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節の LWE 暗号は、安全性の根拠がしっかりしている一方、実用には、大きすぎます。公開鍵は、行列 <InlineMath math="A" /> 全体（<InlineMath math="n \times m" /> 個の <InlineMath math="\mathbb{Z}_q" /> の元）で、暗号文も、平文の何千倍にも膨らみます。この非効率を解消するのが、行列の代わりに、多項式環の元を使う、Ring-LWE です。</p>

            <p className="leading-relaxed">1 つの多項式 <InlineMath math="a" /> は、<InlineMath math="n" /> 個の係数をもち、その掛け算は、<InlineMath math="n \times n" /> の（特別な形の）行列による変換と、同じ働きをします。したがって、1 つの多項式が、<InlineMath math="n" /> 個の LWE の標本を、まとめて表します。この節では、この環を定義し、数論変換による高速な乗算と、標準化された方式 Kyber のパラメータを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式環 R_q と Ring-LWE</h2>

            <ContentBox type="definition" title="Definition 7.4-1 (多項式環 R_q)">
                <p><InlineMath math="n" /> を 2 のべき、<InlineMath math="q" /> を素数とする。環</p>
                <BlockMath math="R_q = \mathbb{Z}_q[x] / (x^n + 1)" />
                <p>を考える。<InlineMath math="R_q" /> の元は、次数が <InlineMath math="n - 1" /> 以下で、係数が <InlineMath math="\mathbb{Z}_q" /> の元の多項式として、一意に表せる。積は、多項式として掛けてから、<InlineMath math="x^n = -1" /> を使って、次数を <InlineMath math="n - 1" /> 以下に折りたたむ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (R_17 での積)">
                <p><InlineMath math="n = 4" />、<InlineMath math="q = 17" /> とする。<InlineMath math="(1 + 2x)(3 + x^3)" /> を計算する。</p>
                <BlockMath math="(1 + 2x)(3 + x^3) = 3 + 6x + x^3 + 2x^4" />
                <p>で、<InlineMath math="x^4 = -1" /> を使うと、<InlineMath math="2x^4 = -2" />。したがって、積は <InlineMath math="1 + 6x + x^3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この折りたたみには、きれいな公式があります。次数が <InlineMath math="n" /> 以上の項は、符号を反転して、先頭に戻ります。係数の畳み込みで、符号つきで巡回する形になるので、負巡回畳み込み（negacyclic convolution）といいます。</p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (積の係数の公式)">
                <p><InlineMath math="\displaystyle f = \sum_{i} f_i x^i" />、<InlineMath math="\displaystyle g = \sum_{j} g_j x^j" /> の <InlineMath math="R_q" /> での積 <InlineMath math="\displaystyle h = \sum_k h_k x^k" /> の係数は、</p>
                <BlockMath math="h_k = \sum_{i + j = k} f_i g_j - \sum_{i + j = k + n} f_i g_j" />
                <p>で与えられる（<InlineMath math="0 \le k \le n - 1" />）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>多項式として掛けると、積は <InlineMath math="\displaystyle \sum_{i,j} f_i g_j x^{i+j}" /> で、<InlineMath math="0 \le i + j \le 2n - 2" /> である。<InlineMath math="i + j = k \le n - 1" /> の項は、そのまま <InlineMath math="x^k" /> の係数になる。<InlineMath math="n \le i + j \le 2n - 2" /> の項は、<InlineMath math="x^{i+j} = x^{n} x^{i+j-n} = -x^{i + j - n}" /> で、<InlineMath math="k = i + j - n" /> に折り返されて、符号が反転する。つまり、<InlineMath math="i + j = k + n" /> の項が、<InlineMath math="-f_i g_j" /> として、<InlineMath math="x^k" /> の係数に加わる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この環の元の積を、LWE の標本の形で使います。</p>

            <ContentBox type="definition" title="Definition 7.4-2 (Ring-LWE 分布)">
                <p>秘密 <InlineMath math="s \in R_q" /> と、係数の小さい多項式の誤差分布 <InlineMath math="\chi" /> を固定する。<b>Ring-LWE 分布</b>は、一様な <InlineMath math="a \in R_q" /> と、<InlineMath math="e \leftarrow \chi" /> に対して、</p>
                <BlockMath math="(a,\ b = as + e)" />
                <p>の組の分布である。ここで、積と和は <InlineMath math="R_q" /> での演算である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-2 (多項式の積は行列の積)">
                <p><InlineMath math="n = 4" /> とする。<InlineMath math="a = a_0 + a_1 x + a_2 x^2 + a_3 x^3" /> を掛ける操作は、Proposition 7.4-1 から、係数ベクトルへの行列</p>
                <BlockMath math="M_a = \begin{pmatrix} a_0 & -a_3 & -a_2 & -a_1 \\ a_1 & a_0 & -a_3 & -a_2 \\ a_2 & a_1 & a_0 & -a_3 \\ a_3 & a_2 & a_1 & a_0 \end{pmatrix}" />
                <p>の積と同じである。<InlineMath math="a = 1 + 2x + 3x^2 + 4x^3" />、<InlineMath math="s = 1 + x^2" /> のとき、<InlineMath math="M_a (1, 0, 1, 0)^{\top} = (1 - 3,\ 2 - 4,\ 3 + 1,\ 4 + 2)^{\top} = (-2, -2, 4, 6)^{\top}" /> で、これは <InlineMath math="as = -2 - 2x + 4x^2 + 6x^3" /> の係数に一致する。</p>
                <p className="mt-2">したがって、1 つの Ring-LWE の標本 <InlineMath math="(a, as + e)" /> は、<InlineMath math="n" /> 個の LWE の標本を、まとめて表している。行列 <InlineMath math="M_a" /> は、<InlineMath math="n^2" /> 個ではなく、<InlineMath math="n" /> 個の係数 <InlineMath math="a_0, \ldots, a_{n-1}" /> だけで決まる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数論変換と Kyber</h2>

            <p className="leading-relaxed">多項式の積を、素朴に計算すると、<InlineMath math="n^2" /> 回の乗算が要ります。これを速くするのが、数論変換（NTT、number theoretic transform）です。複素数の高速フーリエ変換と同じ発想を、有限体の上で行います。鍵となるのは、<InlineMath math="x^n + 1" /> が、<InlineMath math="\mathbb{F}_q" /> 上で、1 次式の積に分解することです。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (x^n + 1 の因数分解と環の同型)">
                <p><InlineMath math="n" /> を 2 のべき、<InlineMath math="q" /> を <InlineMath math="q \equiv 1 \pmod{2n}" /> を満たす素数とする。<InlineMath math="\mathbb{F}_q" /> に、位数がちょうど <InlineMath math="2n" /> の元 <InlineMath math="\psi" /> が存在して、</p>
                <BlockMath math="x^n + 1 = \prod_{i=0}^{n-1} \bigl(x - \psi^{2i+1}\bigr)" />
                <p>と分解する。さらに、写像 <InlineMath math="f \mapsto (f(\psi^{1}), f(\psi^{3}), \ldots, f(\psi^{2n-1}))" /> は、環の同型 <InlineMath math="R_q \cong \mathbb{F}_q^n" /> を与える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{F}_q^{\times}" /> は、位数 <InlineMath math="q - 1" /> の巡回群で、<InlineMath math="2n \mid q - 1" /> なので、位数 <InlineMath math="2n" /> の元 <InlineMath math="\psi" /> が存在する。<InlineMath math="(\psi^n)^2 = 1" /> で、<InlineMath math="\psi^n \ne 1" /> なので、<InlineMath math="\psi^n = -1" /> である（体で <InlineMath math="y^2 = 1" /> の解は <InlineMath math="\pm 1" />）。</p>
                <p className="mt-2">各 <InlineMath math="\psi^{2i+1}" /> は、<InlineMath math="x^n + 1" /> の根である。実際、<InlineMath math="(\psi^{2i+1})^n = (\psi^{2n})^i \psi^n = \psi^n = -1" /> である。<InlineMath math="\psi" /> の位数が <InlineMath math="2n" /> なので、指数 <InlineMath math="1, 3, \ldots, 2n - 1" /> に対する <InlineMath math="\psi^{2i+1}" /> は、互いに異なる。<InlineMath math="n" /> 次のモニック多項式が、<InlineMath math="n" /> 個の異なる根をもつので、上の因数分解が成り立つ。</p>
                <p className="mt-2">各因数 <InlineMath math="x - \psi^{2i+1}" /> は、互いに素なので、中国剰余定理から、<InlineMath math="\displaystyle R_q = \mathbb{F}_q[x]/(x^n + 1) \cong \prod_i \mathbb{F}_q[x]/(x - \psi^{2i+1}) \cong \mathbb{F}_q^n" /> である。この同型は、<InlineMath math="f \mapsto f \bmod (x - \psi^{2i+1}) = f(\psi^{2i+1})" /> で与えられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この同型で、多項式の積は、各成分の積になります。実際に、Example 7.4-1 の積を、成分ごとの積で、計算してみます。</p>

            <ContentBox type="example" title="Example 7.4-3 (数論変換による積の計算)">
                <p><InlineMath math="n = 4" />、<InlineMath math="q = 17" /> では、<InlineMath math="q \equiv 1 \pmod 8" /> で、<InlineMath math="\psi = 2" /> は位数 8 である（<InlineMath math="2^4 = 16 = -1" />）。<InlineMath math="x^4 + 1" /> の根は、<InlineMath math="\psi^1, \psi^3, \psi^5, \psi^7 = 2, 8, 15, 9" /> である。</p>
                <p className="mt-2"><InlineMath math="f = 1 + 2x" /> の数論変換は、4 つの根での値で、<InlineMath math="(1 + 4,\ 1 + 16,\ 1 + 30,\ 1 + 18) = (5, 0, 14, 2)" />。<InlineMath math="g = 3 + x^3" /> は、<InlineMath math="(3 + 8,\ 3 + 512,\ 3 + 3375,\ 3 + 729) \equiv (11, 5, 12, 1)" /> である。</p>
                <p className="mt-2">成分ごとの積は、<InlineMath math="(5 \cdot 11,\ 0,\ 14 \cdot 12,\ 2 \cdot 1) \equiv (4, 0, 15, 2)" /> である。これが、積 <InlineMath math="fg" /> の数論変換のはずである。Example 7.4-1 の積 <InlineMath math="1 + 6x + x^3" /> の、4 つの根での値は、<InlineMath math="(1 + 12 + 8,\ 1 + 48 + 512,\ 1 + 90 + 3375,\ 1 + 54 + 729) \equiv (4, 0, 15, 2)" /> で、一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この変換を、再帰的に計算すれば、高速になります。公開鍵の大きさでも、Ring-LWE が優れていることを、まとめます。</p>

            <ContentBox type="proposition" title="Proposition 7.4-2 (計算量と記憶量)">
                <p><InlineMath math="n" /> が 2 のべきで、<InlineMath math="q \equiv 1 \pmod{2n}" /> のとき、次のことが成り立つ。</p>
                <p>(1) 数論変換と逆変換は、<InlineMath math="O(n \log n)" /> 回の演算でできる。したがって、<InlineMath math="R_q" /> の積は、<InlineMath math="O(n \log n)" /> 回の演算でできる。</p>
                <p>(2) Ring-LWE の公開鍵（<InlineMath math="a" /> と <InlineMath math="b" />）の大きさは、同程度の安全性をもつ LWE の公開鍵（行列 <InlineMath math="A" />）の、約 <InlineMath math="1/n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x^n + 1 = (x^{n/2} - \psi^{n/2})(x^{n/2} + \psi^{n/2})" /> と分解して、<InlineMath math="f" /> を、2 つの因数で割った余り（次数 <InlineMath math="n/2 - 1" /> 以下の 2 つの多項式）に分ける。この余りの計算は、<InlineMath math="O(n)" /> 回の演算である。それぞれを、再帰的に処理すると、計算量 <InlineMath math="T(n)" /> は、<InlineMath math="T(n) = 2 T(n/2) + O(n)" /> を満たし、<InlineMath math="T(n) = O(n \log n)" /> となる。積は、2 つの多項式の変換、成分ごとの積（<InlineMath math="n" /> 回の乗算）、逆変換で求まる。</p>
                <p className="mt-2">(2) LWE の公開鍵は、<InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> と、<InlineMath math="b" /> である。記憶量は <InlineMath math="n^2 \log q" /> ビット程度。Ring-LWE では、<InlineMath math="a" /> は 1 つの多項式（<InlineMath math="n \log q" /> ビット）で、<InlineMath math="n" /> 個の標本分を、まとめて表す（Example 7.4-2）。<InlineMath math="a" /> は、短い種（乱数の種）から、展開して作れる。したがって、公開鍵の大きさは、<InlineMath math="n" /> の分だけ小さい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">実用の標準である Kyber は、Ring-LWE を、さらに一般化したモジュール LWE を使います。環の元を、1 つではなく、<InlineMath math="k" /> 個並べたベクトルを、秘密とします。</p>

            <ContentBox type="definition" title="Definition 7.4-3 (モジュール LWE と Kyber のパラメータ)">
                <p><b>モジュール LWE</b>は、<InlineMath math="R_q" /> の元を成分とする、行列 <InlineMath math="A \in R_q^{k \times k}" />、秘密のベクトル <InlineMath math="s \in R_q^k" />、小さな誤差のベクトル <InlineMath math="e \in R_q^k" /> から、<InlineMath math="(A, b = As + e)" /> を作る問題である。<InlineMath math="k = 1" /> のとき、Ring-LWE になる。</p>
                <p>Kyber は、<InlineMath math="n = 256" />、<InlineMath math="q = 3329" /> を使う。<InlineMath math="k = 2, 3, 4" /> が、それぞれ Kyber-512、768、1024 に対応する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-4 (Kyber-768 の公開鍵)">
                <p><InlineMath math="k = 3" /> の Kyber-768 では、公開鍵の主要部分 <InlineMath math="b = As + e \in R_q^3" /> は、3 個の多項式である。各多項式は、256 個の係数をもち、各係数は <InlineMath math="\mathbb{Z}_{3329}" /> の元（12 ビット）なので、<InlineMath math="3 \times 256 \times 12 = 9216" /> ビット、すなわち 1152 バイトである。行列 <InlineMath math="A" /> は、32 バイトの種から展開するので、公開鍵の全体は、1184 バイトである。</p>
                <p className="mt-2">LWE（Example 7.3-3）の、素朴な構成では、行列 <InlineMath math="A" /> だけで、数百キロバイトから数メガバイトになる。モジュール構造と種の展開で、大幅に小さくなっている。</p>
            </ContentBox>

            <p className="leading-relaxed">暗号文の大きさも、さらに小さくできます。係数の下位ビットを、切り捨てる圧縮を行います。復号の誤差の余裕（<InlineMath math="q/4" />）が大きいので、少しの誤差を、許せるのです。</p>

            <ContentBox type="proposition" title="Proposition 7.4-3 (圧縮と展開の誤差)">
                <p><InlineMath math="x \in \mathbb{Z}_q" /> を、<InlineMath math="d" /> ビットに圧縮して展開する。</p>
                <BlockMath math="y = \left\lceil \frac{2^d}{q} x \right\rfloor \bmod 2^d, \qquad x' = \left\lceil \frac{q}{2^d} y \right\rfloor" />
                <p>（<InlineMath math="\lceil \cdot \rfloor" /> は、最も近い整数への丸め）。このとき、<InlineMath math="x' - x" /> を <InlineMath math="q" /> を法として、絶対値が最小の代表元でとったものの絶対値は、<InlineMath math="\lceil q / 2^{d+1} \rceil" /> 以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t = 2^d x / q" /> として、<InlineMath math="y_0 = \lceil t \rfloor" /> とおく。<InlineMath math="|y_0 - t| \le 1/2" /> である。<InlineMath math="y \equiv y_0 \pmod{2^d}" /> なので、<InlineMath math="q y / 2^d" /> と <InlineMath math="q y_0 / 2^d" /> は、<InlineMath math="q" /> の整数倍だけ異なる。したがって、<InlineMath math="q" /> を法として、<InlineMath math="x' \equiv \lceil q y_0 / 2^d \rfloor" /> である。</p>
                <p className="mt-2"><InlineMath math="x" /> が整数なので、<InlineMath math="x' - x \equiv \lceil q y_0 / 2^d - x \rfloor" /> である。ここで、</p>
                <BlockMath math="\left| \frac{q y_0}{2^d} - x \right| = \frac{q}{2^d} |y_0 - t| \le \frac{q}{2^{d+1}}" />
                <p>なので、丸めても、絶対値は、<InlineMath math="\lceil q/2^{d+1} \rceil" /> を超えない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.4-5 (q = 3329 での圧縮)">
                <p><InlineMath math="d = 1" /> の誤差の上限は、<InlineMath math="\lceil 3329/4 \rceil = 833" /> である。<InlineMath math="x = 1700" /> を圧縮すると、<InlineMath math="y = \lceil 2 \cdot 1700/3329 \rfloor = 1" />、展開すると <InlineMath math="x' = \lceil 3329/2 \rfloor = 1665" /> で、誤差は <InlineMath math="1665 - 1700 = -35" /> で、上限以内である。1 ビットに圧縮しても、<InlineMath math="x" /> が <InlineMath math="q/2" /> に近いか、0 に近いか、という情報は残る。</p>
                <p className="mt-2"><InlineMath math="d = 10" /> の上限は、<InlineMath math="\lceil 3329/2048 \rceil = 2" /> である。<InlineMath math="x = 2000" /> では、<InlineMath math="y = 615" />、<InlineMath math="x' = \lceil 3329 \cdot 615/1024 \rfloor = 1999" /> で、誤差は <InlineMath math="-1" /> である。12 ビットの係数を、10 ビットに圧縮しても、誤差は 2 以下に収まる。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="Kyber と ML-KEM">
                <p>Kyber は、モジュール LWE にもとづく鍵カプセル化方式（KEM）です。公開鍵暗号の部分は、この節の構成を元にして、さらに、選択暗号文攻撃への安全性を、藤崎＝岡本変換と呼ばれる手法で、加えています。2024 年に、NIST は、これを ML-KEM（FIPS 203）として標準化しました。Kyber-768 に当たる ML-KEM-768 は、公開鍵 1184 バイト、暗号文 1088 バイトで、効率の面で、RSA（暗号文が 256 バイト）や楕円曲線（暗号文が 32 バイト）に比べて、鍵と暗号文が大きいものの、実用的な大きさです。</p>
                <p className="mt-2">なお、Kyber の <InlineMath math="q = 3329" /> は、<InlineMath math="3329 - 1 = 2^8 \cdot 13" /> で、<InlineMath math="2n = 512" /> の倍数に 1 を足した数ではありません。そのため、<InlineMath math="x^{256} + 1" /> は 1 次式までは分解せず、128 個の 2 次式の積に分解します。Kyber の数論変換は、この 2 次式までの変換（不完全な数論変換）で、Theorem 7.4-1 の考え方を、一部の段階で止めたものです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、Ring-LWE、数論変換、モジュール LWE と Kyber のパラメータ、圧縮の誤差を調べました。次の節では、格子以外の耐量子暗号と、標準化の動向を見ます。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="R_q = \mathbb{Z}_q[x]/(x^n + 1)" /> の積は、<InlineMath math="x^n = -1" /> による負巡回畳み込みで、1 つの多項式が <InlineMath math="n" /> 個の標本を表す（Definition 7.4-1、Proposition 7.4-1）。</li>
                    <li><InlineMath math="q \equiv 1 \pmod{2n}" /> なら、<InlineMath math="x^n + 1" /> は 1 次式に分解し、<InlineMath math="R_q \cong \mathbb{F}_q^n" /> である（Theorem 7.4-1）。</li>
                    <li>数論変換で、積が <InlineMath math="O(n \log n)" /> になり、公開鍵は LWE の約 <InlineMath math="1/n" /> になる（Proposition 7.4-2）。</li>
                    <li>Kyber は、<InlineMath math="n = 256" />、<InlineMath math="q = 3329" /> のモジュール LWE で、圧縮の誤差は <InlineMath math="\lceil q/2^{d+1} \rceil" /> 以下である（Definition 7.4-3、Proposition 7.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
